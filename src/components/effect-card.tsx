'use client';

import { useState } from 'react';
import { Check, Copy, Code2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard API not available — show manual copy hint
      toast({ description: 'Copy failed — please select and copy manually', duration: 3000 });
      return;
    }
    setCopied(true);
    toast({
      description: 'CSS copied to clipboard!',
      duration: 2000,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group code-block-wrapper">
      <div className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 z-10">
        <Button
          size="sm"
          variant="ghost"
          onClick={handleCopy}
          className="copy-btn h-6 sm:h-7 px-2 text-[10px] sm:text-xs gap-1 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white/80 opacity-0 transition-opacity"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-green-400" /> <span className="text-green-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </Button>
      </div>
      <pre className="text-[10px] sm:text-xs leading-relaxed p-3 sm:p-4 pr-12 sm:pr-16 overflow-x-auto custom-scrollbar rounded-lg bg-[#0d0d0d] border border-white/5 text-amber-200/70 font-mono max-h-48 sm:max-h-64" style={{ overflowY: 'auto' }}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface EffectCardProps {
  id: string;
  name: string;
  description: string;
  cssCode: string;
  children: React.ReactNode;
}

export function EffectCard({ name, description, cssCode, children }: EffectCardProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="group rounded-xl sm:rounded-2xl border border-white/[0.06] bg-[#111] overflow-hidden transition-all duration-300 hover:border-amber-500/20 hover:shadow-lg hover:shadow-amber-500/5">
      {/* Demo Area — responsive height */}
      <div className="effect-demo relative bg-[#0a0a0a] min-h-[160px] sm:min-h-[180px] md:min-h-[200px] border-b border-white/[0.04] p-3 sm:p-4">
        {children}
      </div>

      {/* Info Area */}
      <div className="p-3 sm:p-4 md:p-5">
        <div className="flex items-start justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base text-white font-sans truncate">{name}</h3>
            <p className="text-xs sm:text-sm text-white/35 mt-0.5 line-clamp-2">{description}</p>
          </div>
          <Button
            size="sm"
            variant={showCode ? 'default' : 'outline'}
            onClick={() => setShowCode(!showCode)}
            className={`shrink-0 h-7 sm:h-8 gap-1 sm:gap-1.5 text-[10px] sm:text-xs px-2 sm:px-3 ${
              showCode
                ? 'bg-amber-500 hover:bg-amber-600 text-black'
                : 'border-white/10 text-white/50 hover:text-white/80 hover:bg-white/5'
            }`}
          >
            {showCode ? (
              <>
                <Eye className="h-3 sm:h-3.5 w-3 sm:w-3.5" /> Demo
              </>
            ) : (
              <>
                <Code2 className="h-3 sm:h-3.5 w-3 sm:w-3.5" /> Code
              </>
            )}
          </Button>
        </div>

        {showCode && <CodeBlock code={cssCode} />}
      </div>
    </div>
  );
}
