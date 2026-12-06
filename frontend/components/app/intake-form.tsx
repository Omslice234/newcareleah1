'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { type IntakeFormData } from '@/lib/form-fields';
import { cn } from '@/lib/shadcn/utils';

interface IntakeFormProps {
  formData: IntakeFormData;
  onFormDataChange: (data: IntakeFormData) => void;
  isSubmitted: boolean;
  onSubmit: () => void;
  className?: string;
}

const inputStyle =
  'h-12 rounded-xl border-input bg-background px-4 text-base shadow-none transition-colors focus-visible:border-violet-500 focus-visible:ring-violet-500/20 md:text-sm';

const textareaStyle =
  'min-h-28 resize-y rounded-xl border-input bg-background px-4 py-3 text-base leading-relaxed shadow-none transition-colors focus-visible:border-violet-500 focus-visible:ring-violet-500/20 md:text-sm';

const cardStyle =
  'gap-0 overflow-hidden rounded-2xl border-border bg-card py-0 shadow-none';

const headerStyle =
  'border-b border-border bg-muted/40 px-5 py-4';

const titleStyle =
  'text-base font-semibold tracking-tight';

const contentStyle =
  'space-y-5 px-5 py-5';

export function IntakeForm({
  formData,
  onFormDataChange,
  isSubmitted,
  onSubmit,
  className,
}: IntakeFormProps) {
  const reduceMotion = useReducedMotion();

  const updateField = (field: keyof IntakeFormData, value: string) => {
    onFormDataChange({ ...formData, [field]: value });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  if (isSubmitted) {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.25 }}
        className={cn(
          'flex flex-col items-center justify-center px-6 py-16 text-center',
          className
        )}
      >
        <div className="mb-6 flex size-20 items-center justify-center rounded-full border border-violet-200 bg-violet-50 text-violet-600 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
          <svg
            aria-hidden="true"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>

        <h2 className="text-2xl font-semibold tracking-tight">
          Intake submitted
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          Thank you for completing your intake form.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'space-y-6 p-5 pb-10 sm:p-7',
        className
      )}
    >
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Your intake details
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Your answers appear here as you speak. You can also edit
          the fields directly.
        </p>
      </div>

      <Card className={cardStyle}>
        <CardHeader className={headerStyle}>
          <CardTitle className={titleStyle}>
            Personal information
          </CardTitle>
        </CardHeader>

        <CardContent className={contentStyle}>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full legal name</Label>
            <Input
              id="fullName"
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="Enter your full legal name"
              className={inputStyle}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dob">Date of birth</Label>
            <Input
              id="dob"
              value={formData.dob}
              onChange={(e) => updateField('dob', e.target.value)}
              placeholder="MM/DD/YYYY"
              className={inputStyle}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Home address</Label>
            <Input
              id="address"
              autoComplete="street-address"
              value={formData.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="Enter your current home address"
              className={inputStyle}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input
              id="phone"
              autoComplete="tel"
              inputMode="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="Include your country code if applicable"
              className={inputStyle}
            />
          </div>
        </CardContent>
      </Card>

      <Card className={cardStyle}>
        <CardHeader className={headerStyle}>
          <CardTitle className={titleStyle}>
            Emergency contact
          </CardTitle>
        </CardHeader>

        <CardContent className={contentStyle}>
          <div className="space-y-2">
            <Label htmlFor="emergencyName">Contact name</Label>
            <Input
              id="emergencyName"
              value={formData.emergencyName}
              onChange={(e) =>
                updateField('emergencyName', e.target.value)
              }
              placeholder="Enter their full name"
              className={inputStyle}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="emergencyRelationship">
              Relationship to you
            </Label>
            <Input
              id="emergencyRelationship"
              value={formData.emergencyRelationship}
              onChange={(e) =>
                updateField('emergencyRelationship', e.target.value)
              }
              placeholder="For example, spouse or parent"
              className={inputStyle}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="emergencyPhone">Contact phone number</Label>
            <Input
              id="emergencyPhone"
              inputMode="tel"
              value={formData.emergencyPhone}
              onChange={(e) =>
                updateField('emergencyPhone', e.target.value)
              }
              placeholder="Enter their phone number"
              className={inputStyle}
            />
          </div>
        </CardContent>
      </Card>

      <Card className={cardStyle}>
        <CardHeader className={headerStyle}>
          <CardTitle className={titleStyle}>
            Medications and allergies
          </CardTitle>
        </CardHeader>

        <CardContent className={contentStyle}>
          <div className="space-y-2">
            <Label htmlFor="medications">Current medications</Label>
            <Textarea
              id="medications"
              value={formData.medications}
              onChange={(e) =>
                updateField('medications', e.target.value)
              }
              placeholder="List your current medications"
              rows={3}
              className={textareaStyle}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Allergies</Label>
            <Textarea
              id="allergies"
              value={formData.allergies}
              onChange={(e) =>
                updateField('allergies', e.target.value)
              }
              placeholder="List any reported allergies"
              rows={3}
              className={textareaStyle}
            />
          </div>
        </CardContent>
      </Card>

      <Card className={cardStyle}>
        <CardHeader className={headerStyle}>
          <CardTitle className={titleStyle}>
            Reason for your visit
          </CardTitle>
        </CardHeader>

        <CardContent className={contentStyle}>
          <div className="space-y-2">
            <Label htmlFor="reasonForVisit">
              What would you like the healthcare team to know?
            </Label>
            <Textarea
              id="reasonForVisit"
              value={formData.reasonForVisit}
              onChange={(e) =>
                updateField('reasonForVisit', e.target.value)
              }
              placeholder="Describe your main concern in your own words"
              rows={4}
              className={textareaStyle}
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4 border-t border-border pt-6">
        <p className="text-sm leading-6 text-muted-foreground">
          Review your details and make any corrections before submitting.
        </p>

        <Button
          type="submit"
          id="submit-intake-form"
          data-testid="submit-intake-form"
          aria-label="Submit intake form"
          size="lg"
          className="h-13 w-full rounded-xl bg-violet-600 font-sans text-base font-semibold text-white shadow-md shadow-violet-600/15 transition-colors hover:bg-violet-700 focus-visible:ring-violet-500"
        >
          Submit intake form
        </Button>
      </div>
    </form>
  );
}