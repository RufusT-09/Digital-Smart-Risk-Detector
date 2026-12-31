import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Loader2, Search, Trash2, UploadCloud } from 'lucide-react';
import { AnalysisResultCard } from '../components/AnalysisResultCard';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { AnalysisResult } from '../types';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/png', 'image/jpeg'];

export function ScreenshotScannerPage() {
  const { t, lang, user, showToast } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [ocrEngine, setOcrEngine] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [ocrStatus, setOcrStatus] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = async (file: File) => {
    setError('');
    setResult(null);
    setSaved(false);
    setExtractedText('');
    setOcrEngine(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Unsupported file format. Please upload a PNG, JPG, or JPEG image.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('Image is larger than 5 MB. Please upload a smaller screenshot.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        setError('Could not read the selected image.');
        return;
      }
      setPreviewUrl(dataUrl);
      setFileName(file.name);
      setExtracting(true);
      setOcrStatus(t.scanner.extracting);

      try {
        const res = await api.extractOcr({
          imageBase64: dataUrl,
          mimeType: file.type as 'image/png' | 'image/jpeg',
        });
        if (res.text && res.text.trim().length > 0) {
          setExtractedText(res.text.trim());
          setOcrEngine('Gemini Vision OCR');
        } else {
          // Run real in-browser Tesseract.js OCR
          setOcrStatus(t.scanner.extractingLocal);
          const { createWorker } = await import('tesseract.js');
          const worker = await createWorker('eng');
          const ocrResult = await worker.recognize(dataUrl);
          await worker.terminate();
          const localText = ocrResult.data.text?.trim() || '';
          setExtractedText(localText);
          setOcrEngine('Tesseract OCR (browser)');
          if (!localText) {
            setError('No readable text detected in this screenshot. You can type or paste it below.');
          }
        }
      } catch {
        setError('Text extraction failed. You can edit or paste the message manually below.');
      } finally {
        setExtracting(false);
        setOcrStatus('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  const handleClear = () => {
    setPreviewUrl(null);
    setFileName('');
    setExtractedText('');
    setOcrEngine(null);
    setResult(null);
    setError('');
    setSaved(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (extractedText.trim().length < 5) {
      setError('Please ensure there are at least 5 characters of extracted text before analyzing.');
      return;
    }
    setError('');
    setSaved(false);
    setAnalyzing(true);
    try {
      const res = await api.analyzeMessage({
        text: extractedText.trim(),
        explanationLanguage: lang,
        scanType: 'screenshot',
        saveToHistory: false,
      });
      setResult(res.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = async () => {
    if (!result || !user) return;
    setSaving(true);
    try {
      await api.saveHistoryItem({
        scanType: 'screenshot',
        title: fileName ? `Screenshot · ${fileName}` : extractedText.trim().slice(0, 60),
        inputText: extractedText.trim(),
        result,
      });
      setSaved(true);
      showToast(t.analyzer.savedMsg, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.scanner.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.scanner.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upload / Preview */}
        <div className="lg:col-span-5 bg-[#1C2B32] border border-[#30434A] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.28)] p-6 space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
            }}
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
              isDragging
                ? 'border-[#00A878] bg-[#00A878]/15'
                : 'border-[#30434A] hover:border-[#00C897] bg-[#17232B]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Uploaded screenshot preview"
                className="max-h-64 mx-auto rounded-lg border border-[#30434A] object-contain"
              />
            ) : (
              <div className="py-8 flex flex-col items-center">
                <UploadCloud className="w-10 h-10 text-[#00C897] mb-3" />
                <p className="text-sm font-medium text-white">{t.scanner.dropPrompt}</p>
                <p className="text-xs text-[#B8C7CC] mt-1">{t.scanner.supportedFormats}</p>
              </div>
            )}
          </div>

          {previewUrl && (
            <div className="flex items-center justify-between text-xs text-[#B8C7CC]">
              <span className="truncate max-w-[190px]">{fileName}</span>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 text-[#F87171] font-semibold hover:underline cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.scanner.clearUpload}</span>
              </button>
            </div>
          )}

          {extracting && (
            <div className="flex items-center gap-2 text-xs text-[#A7F3D0] font-medium">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{ocrStatus}</span>
            </div>
          )}

          <p className="text-xs text-[#B8C7CC] leading-relaxed">{t.scanner.safetyNotice}</p>
        </div>

        {/* Extracted Text Editor */}
        <div className="lg:col-span-7 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-white">{t.scanner.extractedText}</h2>
              <p className="text-xs text-[#B8C7CC]">{t.scanner.extractedHint}</p>
            </div>
            {ocrEngine && (
              <span className="text-xs text-[#B8C7CC] shrink-0">{ocrEngine}</span>
            )}
          </div>

          <textarea
            rows={9}
            value={extractedText}
            onChange={(e) => {
              setExtractedText(e.target.value);
              if (error) setError('');
            }}
            placeholder={t.analyzer.inputPlaceholder}
            className="w-full p-4 text-sm text-white bg-[#17232B] border border-[#30434A] rounded-lg focus:outline-none focus:border-[#00C897] focus:bg-[#17232B] leading-relaxed"
          />

          {error && (
            <p role="alert" className="text-sm text-[#F87171]">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={analyzing || extracting}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-60"
          >
            {analyzing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            <span>{analyzing ? t.analyzer.analyzing : t.scanner.analyzeExtracted}</span>
          </button>
        </div>
      </div>

      {result && (
        <AnalysisResultCard
          result={result}
          onSave={handleSave}
          saving={saving}
          saved={saved}
          canSave={Boolean(user)}
          saveHint={t.analyzer.signInToSave}
        />
      )}
    </div>
  );
}
