'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useForm, type FieldErrors, type Path } from 'react-hook-form';
import { creatorApplicationSchema, type CreatorApplicationInput } from '@/lib/schemas';
import { track } from '@/lib/track';
import { uiEase } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { applicationForm as c, collabPreferences, contactMethods } from '@/content/v3/forms';
import { creatorCategories, creatorSizes, creatorTypes, languages } from '@/content/v3/taxonomy';
import { phonePrefix } from '@/content/forms';
import { ChipGroupField, ConsentField, Honeypot, SelectField, TextAreaField, TextField } from '@/components/forms/Fields';
import { Success } from '@/components/forms/Success';
import { Button } from '@/components/ui/Button';
import { resolve, Shell, SubmitRow, useSubmit } from '@/components/forms/LeadForms';

type F = Path<CreatorApplicationInput>;
/** Which fields live on which step: Next validates only these, and errors send you back to their step. */
const STEPS: F[][] = [
  ['name', 'email', 'phone', 'city', 'contactMethod'],
  ['instagram', 'youtube', 'otherLinks', 'primaryCategory', 'tier'],
  ['creatorType', 'portfolio', 'description', 'languages', 'preferences', 'consent'],
];
const LAST = STEPS.length - 1;
const stepOf = (errors: FieldErrors<CreatorApplicationInput>) => STEPS.findIndex((fields) => fields.some((f) => errors[f as keyof typeof errors]));

/** The creator application from the brief: three short steps with a progress indicator. Mobile first. */
export function CreatorApplicationForm({ titleId }: { titleId: string }) {
  const { register, handleSubmit, setError, clearErrors, trigger, getValues, formState } = useForm<CreatorApplicationInput>({
    resolver: resolve<CreatorApplicationInput>(creatorApplicationSchema),
    defaultValues: { kind: 'creator-application', consent: false, languages: [], preferences: [] },
    shouldUnregister: false,
  });
  const { done, failure, pending, submit } = useSubmit(setError);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);
  const started = useRef(false);
  const e = formState.errors;

  useEffect(() => {
    if (done) track('creator_application_submit');
  }, [done]);

  // A server-side error on an earlier step sends the visitor back to it (state adjusted during render).
  const errorStep = stepOf(e);
  if (errorStep !== -1 && errorStep < step) setStep(errorStep);

  // Keyboard and screen-reader users land on the new step's heading, not at the bottom of the form.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: false });
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setStep(to);
  };

  const next = async () => {
    const ok = await trigger(STEPS[step]);
    if (step === 1) {
      const { instagram, youtube, otherLinks } = getValues();
      if (!instagram?.trim() && !youtube?.trim() && !otherLinks?.trim()) {
        setError('instagram', { message: c.needOneLink });
        return;
      }
    }
    if (ok) go(step + 1);
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    if (step < LAST) {
      ev.preventDefault();
      void next();
      return;
    }
    void handleSubmit(submit, (errors) => {
      const at = stepOf(errors);
      if (at !== -1 && at !== step) go(at);
    })(ev);
  };

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track('creator_application_start');
  };

  return (
    <Shell titleId={titleId} eyebrow={c.eyebrow} title={c.title} intro={c.intro} done={done} success={<Success {...c.success} />}>
      {/* Progress */}
      <ol className="mt-8 grid grid-cols-3 gap-2" aria-label={c.stepOf(step + 1, STEPS.length)}>
        {c.steps.map((label, i) => (
          <li key={label} aria-current={i === step ? 'step' : undefined} className="flex flex-col gap-2">
            <span className="relative h-1.5 overflow-hidden rounded-full bg-black/10">
              <motion.span className="absolute inset-0 origin-left rounded-full bg-orange" initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: 0.6, ease: uiEase }} />
            </span>
            <span className={cn('font-mono text-[0.66rem] uppercase tracking-[0.08em] transition-colors', i === step ? 'text-ink' : 'text-ink/50')}>
              <span className="mr-1 text-orange-text">0{i + 1}</span> <span className="max-sm:sr-only">{label}</span>
            </span>
          </li>
        ))}
      </ol>

      <form onSubmit={onSubmit} onFocus={onStart} onChange={() => step === 1 && clearErrors('instagram')} noValidate className="relative mt-6">
        <input type="hidden" {...register('kind')} />
        <Honeypot {...register('website')} />
        <p ref={heading} tabIndex={-1} className="font-display text-[1.15rem] uppercase outline-none">
          <span className="sr-only">{c.stepOf(step + 1, STEPS.length)}: </span>
          {c.steps[step]}
        </p>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: uiEase }}
            className="mt-5 grid gap-5 sm:grid-cols-2"
          >
            {step === 0 && (
              <>
                <TextField label={c.fields.name} placeholder={c.placeholders.name} autoComplete="name" error={e.name?.message} {...register('name')} />
                <TextField label={c.fields.email} placeholder={c.placeholders.email} type="email" autoComplete="email" error={e.email?.message} {...register('email')} />
                <TextField label={c.fields.phone} placeholder={c.placeholders.phone} type="tel" inputMode="tel" autoComplete="tel-national" prefix={phonePrefix} error={e.phone?.message} {...register('phone')} />
                <TextField label={c.fields.city} placeholder={c.placeholders.city} autoComplete="address-level2" error={e.city?.message} {...register('city')} />
                <ChipGroupField type="radio" className="sm:col-span-2" label={c.fields.contactMethod} options={contactMethods} error={e.contactMethod?.message} inputProps={register('contactMethod')} />
              </>
            )}
            {step === 1 && (
              <>
                <TextField label={c.fields.instagram} placeholder={c.placeholders.instagram} autoCapitalize="none" spellCheck={false} error={e.instagram?.message} {...register('instagram')} />
                <TextField label={c.fields.youtube} placeholder={c.placeholders.youtube} type="url" autoCapitalize="none" spellCheck={false} error={e.youtube?.message} {...register('youtube')} />
                <TextAreaField className="sm:col-span-2" rows={2} label={c.fields.otherLinks} placeholder={c.placeholders.otherLinks} error={e.otherLinks?.message} {...register('otherLinks')} />
                <SelectField label={c.fields.category} options={creatorCategories} error={e.primaryCategory?.message} {...register('primaryCategory')} />
                <SelectField label={c.fields.tier} options={creatorSizes} error={e.tier?.message} {...register('tier')} />
              </>
            )}
            {step === 2 && (
              <>
                <ChipGroupField type="radio" className="sm:col-span-2" label={c.fields.creatorType} options={creatorTypes} error={e.creatorType?.message} inputProps={register('creatorType')} />
                <TextField className="sm:col-span-2" label={c.fields.portfolio} placeholder={c.placeholders.portfolio} type="url" autoCapitalize="none" spellCheck={false} error={e.portfolio?.message} {...register('portfolio')} />
                <TextAreaField className="sm:col-span-2" label={c.fields.bio} placeholder={c.placeholders.bio} error={e.description?.message} {...register('description')} />
                <ChipGroupField className="sm:col-span-2" label={c.fields.languages} options={languages} error={e.languages?.message} inputProps={register('languages')} />
                <ChipGroupField className="sm:col-span-2" label={c.fields.preferences} options={collabPreferences} error={e.preferences?.message} inputProps={register('preferences')} />
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {step < LAST ? (
            <div className="flex items-center justify-between gap-3 sm:col-span-2">
              {step > 0 ? <Button cta={{ label: c.back }} variant="link-light" icon="arrow" magnetic={false} onClick={() => go(step - 1)} className="[&_svg]:rotate-180" /> : <span />}
              <Button cta={{ label: c.next }} type="submit" magnetic={false} />
            </div>
          ) : (
            <>
              <div className="sm:col-span-2">
                <Button cta={{ label: c.back }} variant="link-light" icon="arrow" magnetic={false} onClick={() => go(step - 1)} className="[&_svg]:rotate-180" />
              </div>
              <SubmitRow pending={pending} failure={failure} label={c.submit} consent={<ConsentField wording={c.consent} error={e.consent?.message} {...register('consent')} />} />
            </>
          )}
        </div>
      </form>
    </Shell>
  );
}
