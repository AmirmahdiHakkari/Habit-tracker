import { Controller, useForm } from "react-hook-form";
import type { Habit } from "../types";
import clsx from "clsx";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate, useParams } from "react-router";

const EditHabitForm = () => {
  const [loading, setLoading] = useState(false);

  const { theme, habits, UpdateHabit } = useContext(AppContext);
  const isLight = theme === "light";
  const navigate = useNavigate();
  const { id } = useParams();

  const [selectedColor, setSelectedColor] = useState("red");
  const colors = ["red", "blue", "green", "yellow", "purple"];

  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    control,
    setError,
    setFocus,
  } = useForm<Habit>({
    defaultValues: {
      HabitName: "",
      Color: selectedColor,
      Details: {
        TimeOfDay: "WholeDay",
        Repeat: "daily",
        Tag: "Good habit",
        StartDate: new Date().toISOString().slice(0, 10),
      },
      checked: false,
    },
  });

  useEffect(() => {
    if (!id) return;
    const habit = habits.find((h) => h.id === Number(id));
    if (habit) {
      setValue("HabitName", habit.HabitName);
      setValue("Color", habit.Color);
      setSelectedColor(habit.Color);
      setValue("Details.TimeOfDay", habit.Details?.TimeOfDay);
      setValue("Details.Repeat", habit.Details?.Repeat);
      setValue("Details.Tag", habit.Details?.Tag);
      setValue("Details.StartDate", habit.Details?.StartDate);
      setValue("checked", habit.checked);
    }
  }, [id, habits, setValue]);

  const onSelectColor = (colorName: string) => {
    setSelectedColor(colorName);
    setValue("Color", colorName);
  };

  const onsubmit = (data: Habit) => {
    setLoading(true);
    const result = UpdateHabit(id!, data);

    if (!result.success) {
      setError("HabitName", {
        type: "manual",
        message: "This habit name already exists!",
      });
      setFocus("HabitName");
      setLoading(false);
      return;
    }

    setTimeout(() => {
      navigate("/All-habits");
      setLoading(false);
    }, 1000);
  };

  return (
    <form
      className="min-h-11/12 flex flex-col justify-evenly px-3 gap-6"
      onSubmit={handleSubmit(onsubmit)}
    >
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-3">
          <span
            className={clsx(
              "text-xl font-semibold",
              isLight ? "text-light-text" : "text-dark-text"
            )}
          >
            Habit name
          </span>
          <input
            type="text"
            placeholder="Habit name"
            {...register("HabitName", {
              required: "Habit name is required!",
              minLength: {
                value: 3,
                message: "The habit name must not be less than 3 characters",
              },
              maxLength: {
                value: 35,
                message:
                  "The habit name should not be longer than 35 characters",
              },
            })}
            className={clsx(
              "w-full px-4 py-3 border rounded-lg font-semibold",
              isLight
                ? "bg-light-surface-background border-gray-300 text-gray-900"
                : "bg-dark-surface-background border-gray-600 text-white",
              {
                "bg-red-100 ring-2 ring-red-600 !text-gray-900 outline-none":
                  errors.HabitName && isLight,
                "bg-red-500/80 ring-2 ring-red-600 !text-white outline-none":
                  errors.HabitName && !isLight,
                "focus:ring-2 focus:ring-indigo-400 focus:outline-none":
                  !errors.HabitName,
              }
            )}
          />
          {errors.HabitName && (
            <span className="text-red-500 font-semibold">
              {errors.HabitName.message}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <span
            className={clsx(
              " text-xl font-semibold",
              isLight ? "text-light-text" : "text-dark-text"
            )}
          >
            Repeat
          </span>

          <select
            {...register("Details.Repeat")}
            className={clsx(
              "w-full px-4 py-3 border rounded-lg font-semibold appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-400",
              isLight
                ? "bg-light-surface-background border-gray-300 text-gray-900"
                : "bg-dark-surface-background border-gray-600 text-white"
            )}
          >
            <option className="font-semibold" value="daily">
              Daily
            </option>
            <option className="font-semibold" value="weekly">
              Weekly
            </option>
            <option className="font-semibold" value="monthly">
              Monthly
            </option>
            <option className="font-semibold" value="yearly">
              Yearly
            </option>
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-3">
          <span
            className={clsx(
              "text-xl font-semibold",
              isLight ? "text-light-text" : "text-dark-text"
            )}
          >
            Tag
          </span>
          <select
            {...register("Details.Tag")}
            className={clsx(
              "w-full px-4 py-3 border rounded-lg font-semibold appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-400",
              isLight
                ? "bg-light-surface-background border-gray-300 text-gray-900"
                : "bg-dark-surface-background border-gray-600 text-white"
            )}
          >
            <option className="font-semibold" value="Good habit">
              Good habit
            </option>
            <option className="font-semibold" value="Bad habit">
              Bad habit
            </option>
            <option className="font-semibold" value="Normal habit">
              Normal habit
            </option>
          </select>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <span
            className={clsx(
              " text-xl font-semibold",
              isLight ? "text-light-text" : "text-dark-text"
            )}
          >
            Color
          </span>
          <div className="flex items-center justify-evenly gap-3 flex-wrap">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => onSelectColor(color)}
                className={clsx(
                  "w-8 h-8 rounded-full border-2 transition-all cursor-pointer",
                  isLight ? "border-gray-100" : "border-gray-700",
                  selectedColor === color &&
                    "ring-2 ring-light-primary scale-105",
                  {
                    "bg-red": color === "red",
                    "bg-blue": color === "blue",
                    "bg-green": color === "green",
                    "bg-orange": color === "yellow",
                    "bg-purple": color === "purple",
                  }
                )}
              />
            ))}
          </div>
          <input type="hidden" value={selectedColor} {...register("Color")} />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-3">
          <span
            className={clsx(
              "text-xl font-semibold",
              isLight ? "text-light-text" : "text-dark-text"
            )}
          >
            Time of day
          </span>
          <select
            {...register("Details.TimeOfDay")}
            className={clsx(
              "w-full px-4 py-3 border rounded-lg font-semibold appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-400",
              isLight
                ? "bg-light-surface-background border-gray-300 text-gray-900"
                : "bg-dark-surface-background border-gray-600 text-white"
            )}
          >
            <option className="font-semibold" value="WholeDay">
              Whole day
            </option>
            <option className="font-semibold" value="Morning">
              Morning
            </option>
            <option className="font-semibold" value="Noon">
              Noon
            </option>
            <option className="font-semibold" value="Night">
              Night
            </option>
          </select>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <span
            className={clsx(
              "text-xl font-semibold",
              isLight ? "text-light-text" : "text-dark-text"
            )}
          >
            Start Date
          </span>
          <Controller
            control={control}
            name="Details.StartDate"
            rules={{ required: "Start date is required" }}
            render={({ field, fieldState }) => (
              <>
                <DatePicker
                  selected={field.value ? new Date(field.value) : null}
                  onChange={(date) =>
                    field.onChange(date ? date.toISOString().slice(0, 10) : "")
                  }
                  dateFormat="yyyy-MM-dd"
                  className={clsx(
                    "w-full px-4 py-3 border rounded-lg font-semibold",
                    isLight
                      ? "border-gray-300 text-gray-900"
                      : "border-gray-600 text-white",
                    {
                      "bg-red-100 ring-2 ring-red-600 !text-gray-900 outline-none":
                        fieldState.error && isLight,
                      "bg-red-500/80 ring-2 ring-red-600 !text-white outline-none":
                        fieldState.error && !isLight,
                      "focus:ring-2 focus:ring-indigo-400 focus:outline-none":
                        !fieldState.error,
                    }
                  )}
                  placeholderText="Select a start date"
                />
                {fieldState.error && (
                  <span className="text-red-500 font-semibold">
                    {fieldState.error.message}
                  </span>
                )}
              </>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
        <button
          type="submit"
          className={clsx(
            "w-full text-white font-semibold text-xl px-6 py-3 rounded-md sm:w-auto",
            loading
              ? "bg-light-primary/70 cursor-auto"
              : "bg-light-primary cursor-pointer"
          )}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          className="bg-red-500 text-white font-semibold text-xl px-6 py-3 rounded-md cursor-pointer w-full sm:w-auto"
          onClick={() => navigate("/All-habits")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditHabitForm;
