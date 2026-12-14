import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useContent } from '@/i18n';

const CV_URL = '/cv/cv-dimas-bagus-prasetyo.pdf';

// tanpa class display di sini, supaya tiap tautan bisa mengatur tampil/sembunyi sendiri
const actionLink =
  'min-h-11 items-center font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-accent-ink';

// tombol "Lihat CV" + dialog berisi PDF; dialog native: Esc, fokus, dan backdrop diurus browser
const CvDialog = ({ className = '' }: { className?: string }) => {
  const { t } = useContent();
  const cv = t.hero.cv;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // sebagian browser (mis. Chrome Android) tidak bisa menampilkan PDF di dalam halaman
  const canEmbed = navigator.pdfViewerEnabled !== false;

  const show = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const hide = () => dialogRef.current?.close();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={show}
        className={className}
      >
        {cv.open}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="cv-title"
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        // klik di luar kotak (backdrop) menutup dialog
        onClick={(e) => e.target === dialogRef.current && hide()}
        className="m-auto h-[min(92dvh,62rem)] max-h-none w-[min(94vw,56rem)] max-w-none overflow-hidden rounded-xl border border-line bg-page p-0 text-ink backdrop:bg-[rgb(6_10_18/0.7)]"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line py-2 pr-2 pl-5">
            <h2 id="cv-title" className="min-w-0 truncate font-display text-lg font-semibold">
              {cv.title}
            </h2>
            <div className="flex shrink-0 items-center gap-5">
              {/* tautan header hanya saat PDF tampil; tampilan cadangan sudah punya tombolnya sendiri */}
              {canEmbed && (
                <>
                  <a href={CV_URL} target="_blank" rel="noreferrer" className={`${actionLink} hidden sm:inline-flex`}>
                    {cv.newTab}
                  </a>
                  <a href={CV_URL} download className={`${actionLink} inline-flex`}>
                    {cv.download}
                  </a>
                </>
              )}
              <button
                type="button"
                onClick={hide}
                aria-label={cv.close}
                title={cv.close}
                className="inline-flex size-11 items-center justify-center rounded-lg text-ink transition-colors duration-150 hover:bg-page-alt active:bg-line"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 bg-page-alt">
            {/* PDF baru dimuat saat dialog dibuka */}
            {open &&
              (canEmbed ? (
                <iframe src={`${CV_URL}#view=FitH&navpanes=0`} title={cv.title} className="size-full border-0" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="max-w-sm text-ink-soft">{cv.noViewer}</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={CV_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center rounded-lg bg-ink px-5 font-medium text-page transition-colors duration-150 hover:bg-ink-soft"
                    >
                      {cv.newTab}
                    </a>
                    <a
                      href={CV_URL}
                      download
                      className="inline-flex h-12 items-center rounded-lg border border-line-strong px-5 font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-page"
                    >
                      {cv.download}
                    </a>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </dialog>
    </>
  );
};

export default CvDialog;
