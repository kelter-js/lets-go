import { type FC, type ChangeEvent } from "react";
import { useFormContext, Controller } from "react-hook-form";

import { type CheckboxProps } from "./types";

import * as S from "./index.styled";

export const Checkbox: FC<CheckboxProps> = ({
  name,
  title,
  isChecked,
  onChange,
}) => {
  const { control } = useFormContext();

  return (
    <S.RadioContainer>
      <Controller
        control={control}
        name={name}
        render={({ field: { value: fieldValue, ...field } }) => (
          <S.CheckboxLabel isChecked={isChecked ?? fieldValue}>
            <input
              type="checkbox"
              {...field}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onChange?.(e.target.checked)
              }
              className="visually-hidden"
            />
            {title}
          </S.CheckboxLabel>
        )}
      />
    </S.RadioContainer>
  );
};
