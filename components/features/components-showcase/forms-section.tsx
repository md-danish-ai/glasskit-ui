"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { SearchIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@ui/button";
import { Calendar } from "@ui/calendar";
import { Checkbox } from "@ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/combobox";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@ui/field";
import { Input } from "@ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@ui/input-group";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/input-otp";
import { Label } from "@ui/label";
import { NativeSelect, NativeSelectOption } from "@ui/native-select";
import { RadioGroup, RadioGroupItem } from "@ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ui/select";
import { Skeleton } from "@ui/skeleton";
import { Slider } from "@ui/slider";
import { Switch } from "@ui/switch";
import { Textarea } from "@ui/textarea";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { BACKDROP_OPTIONS, DEFAULT_PRESET } from "@components/customizer/glass-presets";
import { FRAMEWORK_OPTIONS, PRIORITY_OPTIONS, ROLE_OPTIONS } from "@data/forms";
import { DatePickerCard } from "./date-picker-card";
import {
  contactSupportFormSchema,
  profileFormSchema,
  tokenPresetFormSchema,
  type ContactSupportFormValues,
  type ProfileFormValues,
  type TokenPresetFormValues,
} from "@schemas/forms.schema";

export function FormsSection() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const [framework, setFramework] = React.useState<string | null>(FRAMEWORK_OPTIONS[0]);

  React.useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) setDate(new Date());
    });
    return () => {
      active = false;
    };
  }, []);

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      role: "",
      backdrop: DEFAULT_PRESET.backdrop,
      bio: "",
      notifications: true,
    },
  });

  const tokenForm = useForm<TokenPresetFormValues>({
    resolver: zodResolver(tokenPresetFormSchema),
    mode: "onTouched",
    defaultValues: {
      presetName: "",
      otpCode: "",
      sliderOpacity: 0.56,
      termsAccepted: false,
    },
  });

  const supportForm = useForm<ContactSupportFormValues>({
    resolver: zodResolver(contactSupportFormSchema),
    mode: "onTouched",
    defaultValues: {
      subject: "",
      priority: "medium",
      message: "",
    },
  });

  const handleProfileSubmit = (values: ProfileFormValues) => {
    toast.success(`Profile saved for ${values.fullName}`);
  };

  const handleTokenSubmit = (values: TokenPresetFormValues) => {
    toast.success(`Preset "${values.presetName}" verified (OTP ${values.otpCode})`);
  };

  const handleSupportSubmit = (values: ContactSupportFormValues) => {
    toast.success(`Ticket submitted (${values.priority}): ${values.subject}`);
    supportForm.reset();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Validated Profile Form */}
      <GlassSectionCard
        title="Profile Settings (Active Zod Validation)"
        description="Submit with empty fields or invalid email to see live inline errors."
      >
        <form onSubmit={profileForm.handleSubmit(handleProfileSubmit)} className="space-y-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="profile-name">Full Name</FieldLabel>
              <Input
                id="profile-name"
                placeholder="Danish Mohammed"
                aria-invalid={Boolean(profileForm.formState.errors.fullName)}
                {...profileForm.register("fullName")}
              />
              <FieldError>{profileForm.formState.errors.fullName?.message}</FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="profile-email">Email</FieldLabel>
              <Input
                id="profile-email"
                type="email"
                placeholder="team@glasskit-ui.dev"
                aria-invalid={Boolean(profileForm.formState.errors.email)}
                {...profileForm.register("email")}
              />
              <FieldError>{profileForm.formState.errors.email?.message}</FieldError>
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                control={profileForm.control}
                name="role"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Role</FieldLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger
                        className="w-full"
                        aria-invalid={Boolean(profileForm.formState.errors.role)}
                      >
                        <SelectValue placeholder="Choose role" />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLE_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FieldError>{profileForm.formState.errors.role?.message}</FieldError>
                  </Field>
                )}
              />

              <Field>
                <FieldLabel htmlFor="profile-backdrop">Preferred Backdrop</FieldLabel>
                <NativeSelect id="profile-backdrop" {...profileForm.register("backdrop")}>
                  {BACKDROP_OPTIONS.map((option) => (
                    <NativeSelectOption key={option.id} value={option.id}>
                      {option.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
              <Textarea
                id="profile-bio"
                placeholder="Tell us about your glass theme setup..."
                aria-invalid={Boolean(profileForm.formState.errors.bio)}
                {...profileForm.register("bio")}
              />
              <FieldError>{profileForm.formState.errors.bio?.message}</FieldError>
            </Field>

            <Controller
              control={profileForm.control}
              name="notifications"
              render={({ field }) => (
                <div className="flex items-center justify-between rounded-lg border border-white/20 bg-white/10 px-3 py-2.5">
                  <Label htmlFor="profile-notifications" className="text-xs">
                    Release & token update alerts
                  </Label>
                  <Switch
                    id="profile-notifications"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </div>
              )}
            />
          </FieldGroup>

          <div className="flex gap-2">
            <Button type="submit" disabled={profileForm.formState.isSubmitting}>
              Save Profile
            </Button>
            <Button type="button" variant="outline" onClick={() => profileForm.reset()}>
              Reset
            </Button>
          </div>
        </form>
      </GlassSectionCard>

      {/* Validated Token & OTP Form */}
      <GlassSectionCard
        title="Token Export Verification (OTP + Slider + Checkbox)"
        description="Demonstrates custom Radix controls wired through React Hook Form Controller + Zod."
      >
        <form onSubmit={tokenForm.handleSubmit(handleTokenSubmit)} className="space-y-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="preset-name">Preset Name</FieldLabel>
              <Input
                id="preset-name"
                placeholder="Alpine Studio Glass"
                aria-invalid={Boolean(tokenForm.formState.errors.presetName)}
                {...tokenForm.register("presetName")}
              />
              <FieldError>{tokenForm.formState.errors.presetName?.message}</FieldError>
            </Field>

            <Controller
              control={tokenForm.control}
              name="otpCode"
              render={({ field }) => (
                <Field>
                  <FieldLabel>6-Digit Verification Code</FieldLabel>
                  <InputOTP maxLength={6} value={field.value} onChange={field.onChange}>
                    <InputOTPGroup>
                      {Array.from({ length: 6 }).map((_, index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  <FieldDescription>Enter any 6 digits to pass validation.</FieldDescription>
                  <FieldError>{tokenForm.formState.errors.otpCode?.message}</FieldError>
                </Field>
              )}
            />

            <Controller
              control={tokenForm.control}
              name="sliderOpacity"
              render={({ field }) => (
                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel>Target Alpha</FieldLabel>
                    <span className="font-mono text-xs">{field.value.toFixed(2)}</span>
                  </div>
                  <Slider
                    min={0.05}
                    max={0.95}
                    step={0.01}
                    value={[field.value]}
                    onValueChange={([val]) => field.onChange(val)}
                  />
                </Field>
              )}
            />

            <Controller
              control={tokenForm.control}
              name="termsAccepted"
              render={({ field }) => (
                <Field>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="terms-accept"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                    />
                    <Label htmlFor="terms-accept" className="text-xs">
                      Confirm local export to styles/glass-customizer.css
                    </Label>
                  </div>
                  <FieldError>{tokenForm.formState.errors.termsAccepted?.message}</FieldError>
                </Field>
              )}
            />
          </FieldGroup>

          <div className="flex gap-2">
            <Button type="submit" disabled={tokenForm.formState.isSubmitting}>
              Verify & Export
            </Button>
            <Button type="button" variant="outline" onClick={() => tokenForm.reset()}>
              Reset
            </Button>
          </div>
        </form>
      </GlassSectionCard>

      {/* Validated Support Form */}
      <GlassSectionCard
        title="Feedback Ticket (Radio Group + Zod)"
        description="Priority selection with required subject and minimum message length."
      >
        <form onSubmit={supportForm.handleSubmit(handleSupportSubmit)} className="space-y-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="support-subject">Subject</FieldLabel>
              <Input
                id="support-subject"
                placeholder="Improve blur clarity on small cards"
                aria-invalid={Boolean(supportForm.formState.errors.subject)}
                {...supportForm.register("subject")}
              />
              <FieldError>{supportForm.formState.errors.subject?.message}</FieldError>
            </Field>

            <Controller
              control={supportForm.control}
              name="priority"
              render={({ field }) => (
                <Field>
                  <FieldLabel>Priority</FieldLabel>
                  <RadioGroup value={field.value} onValueChange={field.onChange}>
                    {PRIORITY_OPTIONS.map((opt) => (
                      <div key={opt.value} className="flex items-center gap-2">
                        <RadioGroupItem value={opt.value} id={`priority-${opt.value}`} />
                        <Label htmlFor={`priority-${opt.value}`} className="text-xs font-normal">
                          {opt.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </Field>
              )}
            />

            <Field>
              <FieldLabel htmlFor="support-message">Details</FieldLabel>
              <Textarea
                id="support-message"
                placeholder="Describe expected behavior..."
                aria-invalid={Boolean(supportForm.formState.errors.message)}
                {...supportForm.register("message")}
              />
              <FieldError>{supportForm.formState.errors.message?.message}</FieldError>
            </Field>
          </FieldGroup>

          <div className="flex gap-2">
            <Button type="submit" disabled={supportForm.formState.isSubmitting}>
              Submit Ticket
            </Button>
            <Button type="button" variant="outline" onClick={() => supportForm.reset()}>
              Reset
            </Button>
          </div>
        </form>
      </GlassSectionCard>

      {/* Additional Form Controls */}
      <GlassSectionCard
        title="Input Group, Combobox & Calendar"
        description="Searchable Base UI combobox, grouped addons, and date picker."
      >
        <div className="space-y-4">
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon className="size-4" />
            </InputGroupAddon>
            <InputGroupInput placeholder="Filter CSS variables..." />
            <InputGroupButton variant="ghost" size="xs">
              Find
            </InputGroupButton>
          </InputGroup>

          <Combobox items={FRAMEWORK_OPTIONS} value={framework} onValueChange={setFramework}>
            <ComboboxInput placeholder="Select stack..." showClear />
            <ComboboxContent>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>

          <div className="flex justify-center">
            {date ? (
              <Calendar
                mode="single"
                selected={date}
                today={date}
                onSelect={setDate}
                className="rounded-md"
              />
            ) : (
              <Skeleton className="h-62.5 w-60 rounded-md" />
            )}
          </div>
        </div>
      </GlassSectionCard>
      <div className="lg:col-span-2">
        <DatePickerCard />
      </div>
    </div>
  );
}
