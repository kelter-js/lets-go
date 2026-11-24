import { Controller, useForm } from "react-hook-form";

import { Typography } from "../common/Typography";
import { Icon } from "../Icon";

import { useGetResolution } from "../../hooks/useGetResolutions";

import * as S from "./Interest.styled";

export const Interest = () => {
  const methods = useForm<{ email: string }>({ defaultValues: { email: "" } });
  const { control } = methods;
  const { mobile, desktop } = useGetResolution();

  return (
    <S.Container>
      <Typography className="interest-title" variant="h2">
        Заинтересовались?
      </Typography>
      <Typography className="interest-description" variant="h2">
        Зарегистрируйтесь,
        {mobile && <br />} это быстро и бесплатно!{!mobile && <br />}
        {mobile && <br />} Уже зарегистрированы? Тогда
        {mobile && <br />} скорее{" "}
        <span className="interest-link">авторизуйтесь</span>.
      </Typography>

      <S.InputContainer>
        <Controller
          control={control}
          name="email"
          render={({ field }) => {
            const { value: _unused, ...fieldProps } = field;
            void _unused;
            return <input type="text" {...fieldProps} placeholder="E-mail" />;
          }}
        />
        <S.ButtonExpand className="interest-send">
          {desktop && (
            <Typography className="registration-btn">Регистрация</Typography>
          )}
        </S.ButtonExpand>
      </S.InputContainer>

      <Typography className="interest-help">
        Остались вопросы?
        {mobile && <br />} Мы с радостью на них ответим!
      </Typography>

      <S.ContactsContainer>
        <S.ContactItem>
          <S.IconContainer>
            <Icon iconName="/icons/phone.svg" />
          </S.IconContainer>

          <Typography className="contact-info">8 800 555-86-28</Typography>
        </S.ContactItem>

        <S.ContactItem>
          <S.IconContainer>
            <Icon iconName="/icons/email.svg" />
          </S.IconContainer>

          <Typography className="contact-info">mail@htmlacademy.ru</Typography>
        </S.ContactItem>
      </S.ContactsContainer>
    </S.Container>
  );
};
