import { type FC } from "react";
import { useFormContext, Controller } from "react-hook-form";

import { type TextAreaProps } from "./types";

import * as S from "./index.styled";

export const TextArea: FC<TextAreaProps> = ({
  name,
  placeholder,
  required,
  className,
}) => {
  const { control } = useFormContext();

  return (
    <S.TextAreaContainer className={className}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => {
          const { value: _unused, ...fieldProps } = field;
          void _unused;
          return (
            <textarea {...fieldProps} placeholder={placeholder} required={required} />
          );
        }}
      />
    </S.TextAreaContainer>
  );
};
