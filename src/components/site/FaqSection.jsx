import ApperIcon from '@/components/ApperIcon'
import { BRANCHES } from '@/lib/siteData'
import { FAQS } from '@/lib/seo'

export default function FaqSection() {
  return (
    <section id="faq" className="bg-muted/40 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
            <ApperIcon name="CircleHelp" className="h-4 w-4" />
            अक्सर पूछे जाने वाले सवाल
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
            उरई व बुंदेलखंड में e-Rickshaw खरीदने से पहले
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-base font-bold text-foreground">
                {f.q}
                <ApperIcon name="ChevronDown" className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs font-semibold text-muted-foreground">हम इन शहरों में सेवा देते हैं</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {BRANCHES.map((b) => (
              <span key={b.town} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground/80">
                {b.town} में e-Rickshaw
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
