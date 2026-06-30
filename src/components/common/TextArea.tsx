import { type FC } from "react";
import { useFormContext, Controller } from "react-hook-form";

import { type TextAreaProps } from "./types";
import { TextAreaContainer } from "./index.styled";

export const TextArea: FC<TextAreaProps> = ({
  name,
  placeholder,
  required,
  className,
}) => {
  const { control } = useFormContext();

  return (
    <TextAreaContainer className={className}>
      <Controller
        control={control}
        name={name}
        render={({ field: { value: fieldValue, ...field } }) => (
          <textarea {...field} placeholder={placeholder} required={required} />
        )}
      />
    </TextAreaContainer>
  );
};
