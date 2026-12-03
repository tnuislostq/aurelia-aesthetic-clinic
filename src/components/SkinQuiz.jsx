import React, { useState } from 'react';
import { Sparkles, ArrowLeft, RotateCcw, Clock, ArrowRight, Check } from 'lucide-react';
import { QUIZ_STEPS, recommendTreatment } from '../data/clinicData';

export default function SkinQuiz({ onBookRecommended }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    concern: '',
    skinType: '',
    downtime: '',
  });
  const [completed, setCompleted] = useState(false);

  const currentStep = QUIZ_STEPS[stepIndex];

  const handleSelectOption = (value) => {
    const updated = { ...answers, [currentStep.id]: value };
    setAnswers(updated);

    if (stepIndex < QUIZ_STEPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (completed) {
      setCompleted(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({ concern: '', skinType: '', downtime: '' });
    setStepIndex(0);
    setCompleted(false);
  };

  const recommendation = completed ? recommendTreatment(answers) : null;

  return (
    <section id="quiz" className="py-20 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8B76] font-semibold mb-3">
            Personalized Skin Diagnostic
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#1E1E1E] leading-[1.12]">
            Find Your Ideal Treatment in 3 Steps
          </h2>
          <p className="mt-3 text-[#5C5852] text-[15px] sm:text-base">
            Answer three quick clinical questions to receive a dermatologist-curated recommendation tailored to your skin barrier and schedule.
          </p>
        </div>

        <div className="rounded-[28px] bg-white/85 border border-[#1E1E1E]/10 shadow-[0_20px_50px_-28px_rgba(30,30,30,0.18)] p-6 sm:p-10 lg:p-12">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#1E1E1E]/8">
            <div className="flex items-center gap-2.5 min-w-0">
              {(stepIndex > 0 || completed) && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] font-medium text-[#5C5852] hover:text-[#1E1E1E] transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7A8B76] font-semibold">
                {completed ? 'Your Clinical Match' : currentStep.stepLabel}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {QUIZ_STEPS.map((step, idx) => {
                const isDone = completed || idx < stepIndex;
                const isCurrent = !completed && idx === stepIndex;
                return (
                  <span
                    key={step.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isDone
                        ? 'w-6 sm:w-8 bg-[#7A8B76]'
                        : isCurrent
                        ? 'w-8 sm:w-10 bg-[#C5A47E]'
                        : 'w-5 sm:w-6 bg-[#1E1E1E]/12'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {!completed ? (
            <div key={currentStep.id} className="animate-panel-fade">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1E1E]">
                {currentStep.question}
              </h3>
              <p className="mt-2 text-sm text-[#5C5852]">{currentStep.subtitle}</p>

              <div
                className={`mt-7 grid gap-4 ${
                  currentStep.options.length === 3
                    ? 'grid-cols-1 md:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {currentStep.options.map((opt) => {
                  const selected = answers[currentStep.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`text-left p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer group ${
                        selected
                          ? 'bg-[#FAF8F5] border-[#C5A47E] ring-1 ring-[#C5A47E]/50'
                          : 'bg-[#FAF8F5]/60 border-[#1E1E1E]/10 hover:border-[#C5A47E]/70 hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-serif text-xl font-medium text-[#1E1E1E] group-hover:text-[#1E1E1E]">
                          {opt.title}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            selected
                              ? 'bg-[#7A8B76] border-[#7A8B76] text-white'
                              : 'border-[#1E1E1E]/20 group-hover:border-[#C5A47E]'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <p className="mt-2 text-[13.5px] text-[#5C5852] leading-relaxed">
                        {opt.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="animate-panel-fade">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A8B76]/12 text-[#5F6F5B] text-[11px] uppercase tracking-[0.16em] font-semibold mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Best Clinical Match</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1E1E]">
                    {recommendation.treatment.name}
                  </h3>

                  <p className="mt-3 text-[15px] text-[#5C5852] leading-relaxed">
                    {recommendation.treatment.benefit}
                  </p>

                  <div className="mt-5 p-4 rounded-xl bg-[#FAF8F5] border border-[#1E1E1E]/8 text-sm text-[#1E1E1E]/90">
                    <span className="font-semibold text-[#7A8B76]">Why this fits: </span>
                    {recommendation.rationale}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F5] border border-[#C5A47E]/40 p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#1E1E1E]/8 pb-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5852] block">
                        Category
                      </span>
                      <span className="text-sm font-medium text-[#1E1E1E]">
                        {recommendation.treatment.category}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C5852] block">
                        Starting At
                      </span>
                      <span className="font-serif text-2xl font-semibold text-[#1E1E1E]">
                        {recommendation.treatment.priceFormatted}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-[#5C5852]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#7A8B76]" />
                      {recommendation.treatment.duration}
                    </span>
                    <span>{recommendation.treatment.downtime}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookRecommended(recommendation.treatment.id)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1E1E1E] hover:bg-[#312F2C] text-[#FAF8F5] text-sm font-medium py-3.5 px-5 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Book Recommended Session</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A47E]" />
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#5C5852] hover:text-[#1E1E1E] py-1 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Skin Quiz</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
