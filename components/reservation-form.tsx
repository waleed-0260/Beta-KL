"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { reservationSchema, type ReservationValues } from "@/lib/validations";

const MEAL_TIMES = ["Breakfast", "Lunch", "Afternoon Tea", "Dinner"] as const;

const TIME_SLOTS_BY_MEAL: Record<(typeof MEAL_TIMES)[number], string[]> = {
  Breakfast: ["7:00 AM", "7:30 AM", "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM"],
  Lunch: ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM"],
  "Afternoon Tea": ["3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"],
  Dinner: [
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
  ],
};

const PARTY_SIZES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

const OCCASIONS = ["Birthday", "Anniversary", "Business", "Casual", "Other"];

export function ReservationForm() {
  const [confirmed, setConfirmed] = useState<ReservationValues | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      mealTime: "Dinner",
    },
  });

  const mealTime = watch("mealTime");

  const onSubmit = async (data: ReservationValues) => {
    // TODO: connect to backend — forward to reservation system / notify staff
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log("Reservation submitted", data);
    setConfirmed(data);
  };

  if (confirmed) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="size-10 text-primary" />
        <h2 className="font-heading text-2xl text-foreground">
          Reservation Request Received
        </h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Our team will confirm your table via phone or email shortly.
        </p>
        <div className="mt-2 grid w-full max-w-sm gap-1.5 rounded-lg border border-border bg-background p-4 text-left text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Name</span>
            <span className="text-foreground">{confirmed.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span className="text-foreground">
              {format(confirmed.date, "PPP")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Meal</span>
            <span className="text-foreground">{confirmed.mealTime}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Time</span>
            <span className="text-foreground">{confirmed.timeSlot}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Party size</span>
            <span className="text-foreground">{confirmed.partySize}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" {...register("name")} />
          {errors.name && (
            <p className="text-xs text-destructive">{errors.name.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" {...register("phone")} />
          {errors.phone && (
            <p className="text-xs text-destructive">{errors.phone.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label>Date</Label>
          <Controller
            control={control}
            name="date"
            render={({ field }) => (
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full justify-start font-normal"
                    />
                  }
                >
                  <CalendarIcon className="size-4" />
                  {field.value ? format(field.value, "PPP") : "Select a date"}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={[{ before: new Date() }, { dayOfWeek: [1] }]}
                  />
                </PopoverContent>
              </Popover>
            )}
          />
          {errors.date && (
            <p className="text-xs text-destructive">{errors.date.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Meal time</Label>
          <Controller
            control={control}
            name="mealTime"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  setValue("timeSlot", "");
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MEAL_TIMES.map((meal) => (
                    <SelectItem key={meal} value={meal}>
                      {meal}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Preferred time slot</Label>
          <Controller
            control={control}
            name="timeSlot"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a time" />
                </SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS_BY_MEAL[mealTime ?? "Dinner"].map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.timeSlot && (
            <p className="text-xs text-destructive">
              {errors.timeSlot.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Party size</Label>
          <Controller
            control={control}
            name="partySize"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select party size" />
                </SelectTrigger>
                <SelectContent>
                  {PARTY_SIZES.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                      {size === "10+" ? " — we'll contact you" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.partySize && (
            <p className="text-xs text-destructive">
              {errors.partySize.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Occasion (optional)</Label>
          <Controller
            control={control}
            name="occasion"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an occasion" />
                </SelectTrigger>
                <SelectContent>
                  {OCCASIONS.map((occasion) => (
                    <SelectItem key={occasion} value={occasion}>
                      {occasion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="requests">Special requests (optional)</Label>
        <Textarea
          id="requests"
          placeholder="Dietary restrictions, seating preference, etc."
          {...register("requests")}
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Request Reservation"}
      </Button>
    </form>
  );
}
