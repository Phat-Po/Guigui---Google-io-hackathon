import { AlertCircle, Camera, ChevronRight } from 'lucide-react';

interface HomeSummaryProps {
  productCount: number;
  soonCount: number;
  onScan: () => void;
}

const getSummaryCopy = (productCount: number, soonCount: number) => {
  if (soonCount > 0) {
    return `有 ${soonCount} 件产品进入临期窗口，今天优先检查它们的开封时间和使用顺序。`;
  }

  if (productCount === 1) {
    return '你已经有第一件产品了，现在继续扫码补齐柜子，会比先做复杂设置更有价值。';
  }

  return '今天先从柜子出发，确认已有产品，再继续扫码补充缺的那一类。';
};

export function HomeSummary({ productCount, soonCount, onScan }: HomeSummaryProps) {
  return (
    <section className="rounded-[28px] border border-stone-100 bg-white p-4 shadow-2xs">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-stone-400">今日柜况</p>
          <h2 className="text-lg font-bold tracking-tight text-stone-900">
            {productCount} <span className="text-sm font-normal text-stone-500">件已收纳</span>
          </h2>
        </div>

        <div className="rounded-2xl bg-amber-50 px-3 py-2 text-right">
          <p className="text-[11px] font-medium text-amber-700">临期提醒</p>
          <p className="flex items-center justify-end gap-1 text-lg font-bold tracking-tight text-amber-700">
            {soonCount}
            {soonCount > 0 && <AlertCircle className="h-3.5 w-3.5" />}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-stone-500">{getSummaryCopy(productCount, soonCount)}</p>

      <button
        onClick={onScan}
        className="mt-4 flex w-full items-center justify-between rounded-2xl bg-[#F6F2EC] px-4 py-3 text-left transition-all active:scale-[0.98] hover:bg-[#EEE7DE]"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-white shadow-sm">
            <Camera className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-stone-800">继续扫码添加产品</span>
            <span className="block text-xs text-stone-500">保持 cabinet 为主，scan 是下一步</span>
          </span>
        </span>

        <ChevronRight className="h-4 w-4 text-stone-400" />
      </button>
    </section>
  );
}
