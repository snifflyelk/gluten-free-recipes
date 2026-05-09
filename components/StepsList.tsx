interface StepsListProps {
  steps: string[]
}

export default function StepsList({ steps }: StepsListProps) {
  return (
    <div>
      <h3 className="font-serif text-xl text-brown-700 dark:text-dark-text mb-6">
        Instructions
      </h3>
      <ol className="space-y-6">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-4 group">
            {/* Number */}
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-terracotta-400 text-white flex items-center justify-center text-sm font-serif font-bold shadow-warm-sm">
              {i + 1}
            </div>
            {/* Content */}
            <div className="pt-1.5 pb-6 flex-1 border-b border-beige-200 dark:border-dark-border last:border-b-0 last:pb-0">
              <p className="text-brown-600 dark:text-dark-text leading-relaxed text-sm sm:text-base">
                {step}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
