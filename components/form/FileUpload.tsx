'use client';

import { useState, useCallback, useRef } from 'react';

interface UploadedFile {
  fileName: string;
  text: string;
}

interface FileUploadProps {
  onFilesChanged: (files: UploadedFile[]) => void;
  initialFiles?: UploadedFile[];
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function FileUpload({ onFilesChanged, initialFiles }: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>(initialFiles || []);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null); // currently uploading file name
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(async (fileList: FileList | File[]) => {
    const newFiles = Array.from(fileList);

    // Validate all files first
    for (const file of newFiles) {
      if (file.type !== 'application/pdf') {
        setError(`"${file.name}" — PDF 파일만 업로드 가능합니다.`);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        setError(`"${file.name}" — 파일 크기는 10MB 이하여야 합니다.`);
        return;
      }
    }

    setError(null);

    // Upload each file sequentially
    const uploaded: UploadedFile[] = [];
    for (const file of newFiles) {
      // Skip duplicates
      if (files.some((f) => f.fileName === file.name)) continue;

      setUploading(file.name);
      try {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({ error: { message: '업로드 실패' } }));
          throw new Error(data.error?.message || '업로드 실패');
        }

        const data = await res.json();
        uploaded.push({ fileName: file.name, text: data.data.text });
      } catch (err) {
        setError(`"${file.name}" — ${err instanceof Error ? err.message : '파일 처리 중 오류'}`);
      }
    }

    setUploading(null);

    if (uploaded.length > 0) {
      const next = [...files, ...uploaded];
      setFiles(next);
      onFilesChanged(next);
    }
  }, [files, onFilesChanged]);

  const removeFile = useCallback((fileName: string) => {
    const next = files.filter((f) => f.fileName !== fileName);
    setFiles(next);
    onFilesChanged(next);
  }, [files, onFilesChanged]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  }, [processFiles]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
    // Reset input so the same file can be re-selected
    e.target.value = '';
  }, [processFiles]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-[var(--text-secondary)]">
        참고 PDF (선택, 여러 개 가능)
      </label>

      {/* Uploaded file list */}
      {files.length > 0 && (
        <div className="space-y-1.5">
          {files.map((f) => (
            <div
              key={f.fileName}
              className="flex items-center justify-between px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-lg"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm">📄</span>
                <span className="text-xs text-[var(--success)] font-medium truncate">
                  {f.fileName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(f.fileName)}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--danger)] p-1 transition-colors flex-shrink-0"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
          uploading
            ? 'border-[var(--accent)] bg-[var(--accent-glow)]'
            : 'border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-secondary)]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          multiple
          onChange={handleChange}
          className="hidden"
        />
        {uploading ? (
          <div className="space-y-2">
            <div className="flex justify-center gap-1">
              <div className="w-2 h-2 rounded-full bg-[var(--accent)] dot-bounce" />
              <div className="w-2 h-2 rounded-full bg-[var(--accent)] dot-bounce" />
              <div className="w-2 h-2 rounded-full bg-[var(--accent)] dot-bounce" />
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              &ldquo;{uploading}&rdquo; 분석 중...
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-2xl">📄</p>
            <p className="text-sm text-[var(--text-secondary)]">
              PDF 파일을 드래그하거나 클릭하여 업로드
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              기존 제안서, 회사 소개서 등 · 여러 파일 선택 가능
            </p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-[var(--danger)]">{error}</p>
      )}
    </div>
  );
}
