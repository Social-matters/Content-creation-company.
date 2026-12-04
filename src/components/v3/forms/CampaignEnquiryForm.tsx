'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { campaignEnquirySchema, type CampaignEnquiryInput } from '@/lib/schemas';
import { track } from '@/lib/track';
import { cn } from '@/lib/cn';
import { campaignForm as c, objectives, serviceOptions } from '@/content/v3/forms';
import { industries } from '@/content/v3/taxonomy';
import { budgets, timelines } from '@/content/v2/forms';
import { phonePrefix } from '@/content/forms';
import { ChipGroupField, ConsentField, Honeypot, SelectField, TextAreaField, TextField } from '@/components/forms/Fields';
import { Success } from '@/components/forms/Success';
import { resolve, Shell, SubmitRow, useSubmit } from '@/components/forms/LeadForms';

type Props = { titleId: string; /** Pre-ticked services (from `?service=`). */ services?: string[]; /** Where the visitor came from (a creator, case study or package). */ reference?: string };

function Group({ title, first }: { title: string; first?: boolean }) {
  return <p className={cn('font-display text-[1.05rem] uppercase sm:col-span-2', !first && 'mt-4 border-t-2 border-black pt-6')}>{title}</p>;
}

/** The structured brand enquiry from the brief: brand, campaign, reach, budget and timing. */
export function CampaignEnquiryForm({ titleId, services, reference }: Props) {
  const { register, handleSubmit, setError, formState } = useForm<CampaignEnquiryInput>({
    resolver: resolve<CampaignEnquiryInput>(campaignEnquirySchema),
    defaultValues: { kind: 'campaign-enquiry', consent: false, services: services ?? [], reference },
  });
  const { done, failure, pending, submit } = useSubmit(setError);
  const started = useRef(false);
  const e = formState.errors;

  useEffect(() => {
    if (done) track('brand_enquiry_submit');
  }, [done]);
  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track('brand_enquiry_start');
  };

  return (
    <Shell titleId={titleId} eyebrow={c.eyebrow} title={c.title} intro={c.intro} done={done} success={<Success {...c.success} />}>
      <form onSubmit={handleSubmit(submit)} onFocus={onStart} noValidate className="relative mt-8 grid gap-5 sm:grid-cols-2">
        <input type="hidden" {...register('kind')} />
        <input type="hidden" {...register('reference')} />
        <Honeypot {...register('website')} />
        {reference && (
          <p className="rounded-2xl border-2 border-black bg-cream px-4 py-3 text-sm sm:col-span-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-orange-text">{c.reference}: </span>
            {reference}
          </p>
        )}

        <Group title={c.groups.you} first />
        <TextField label={c.fields.brand} placeholder={c.placeholders.brand} autoComplete="organization" error={e.brand?.message} {...register('brand')} />
        <TextField label={c.fields.name} placeholder={c.placeholders.name} autoComplete="name" error={e.name?.message} {...register('name')} />
        <TextField label={c.fields.email} placeholder={c.placeholders.email} type="email" autoComplete="email" error={e.email?.message} {...register('email')} />
        <TextField label={c.fields.phone} placeholder={c.placeholders.phone} type="tel" inputMode="tel" autoComplete="tel-national" prefix={phonePrefix} error={e.phone?.message} {...register('phone')} />
        <TextField label={c.fields.link} placeholder={c.placeholders.link} autoCapitalize="none" spellCheck={false} error={e.link?.message} {...register('link')} />
        <SelectField label={c.fields.industry} options={industries} error={e.industry?.message} {...register('industry')} />

        <Group title={c.groups.campaign} />
        <ChipGroupField className="sm:col-span-2" label={c.fields.services} options={serviceOptions} error={e.services?.message} inputProps={register('services')} />
        <SelectField className="sm:col-span-2" label={c.fields.objective} options={objectives} error={e.objective?.message} {...register('objective')} />
        <TextAreaField className="sm:col-span-2" label={c.fields.description} placeholder={c.placeholders.description} error={e.description?.message} {...register('description')} />

        <Group title={c.groups.logistics} />
        <TextField label={c.fields.cities} placeholder={c.placeholders.cities} error={e.cities?.message} {...register('cities')} />
        <TextField label={c.fields.audience} placeholder={c.placeholders.audience} error={e.audience?.message} {...register('audience')} />
        <SelectField label={c.fields.budget} options={budgets} error={e.budget?.message} {...register('budget')} />
        <SelectField label={c.fields.timeline} options={timelines} error={e.timeline?.message} {...register('timeline')} />
        <TextAreaField className="sm:col-span-2" rows={3} label={c.fields.requirements} placeholder={c.placeholders.requirements} error={e.requirements?.message} {...register('requirements')} />

        <SubmitRow pending={pending} failure={failure} label={c.submit} consent={<ConsentField error={e.consent?.message} {...register('consent')} />} />
      </form>
    </Shell>
  );
}
