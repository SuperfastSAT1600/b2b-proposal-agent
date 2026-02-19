'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4">
      <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <div className="w-20 h-20 bg-[var(--accent)] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">📊</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            B2B 제안서 에이전트
          </h1>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-lg mx-auto">
            AI가 제안서 전략을 수립하고 슬라이드별 콘텐츠를 기획합니다.
            제목, 카피, 도식, 비주얼까지 — 전문 컨설턴트 수준의 제안서를 만들어보세요.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto text-left">
          {[
            { icon: '📝', title: '정보 입력', desc: '제안 목적과 대상 입력' },
            { icon: '🎯', title: '전략 수립', desc: 'AI와 함께 스토리 설계' },
            { icon: '🖼️', title: '슬라이드 생성', desc: '장표별 콘텐츠 기획' },
            { icon: '✏️', title: '상세 조정', desc: '개별 슬라이드 수정' },
          ].map((item) => (
            <div
              key={item.title}
              className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] space-y-1"
            >
              <span className="text-xl">{item.icon}</span>
              <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
              <p className="text-xs text-[var(--text-muted)]">{item.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => router.push('/new')}
          className="px-8 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-xl font-medium text-base transition-all hover:shadow-lg hover:shadow-[var(--accent-glow)] active:scale-[0.98]"
        >
          제안서 만들기 시작
        </button>
      </div>
    </div>
  );
}
