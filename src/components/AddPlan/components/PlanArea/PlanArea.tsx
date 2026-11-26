import type { FC } from "react";

import type { PlanAreaProps } from "./types";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";
import { TRANSLATED_COUNTRIES, COUNTRY_FLAGS_LIST } from "../../constants";
import { TextArea } from "../../../common/TextArea";

import * as S from "./PlanArea.styled";

export const PlanArea: FC<PlanAreaProps> = ({
  index,
  fieldIndex,
  countryName,
  isLastOne,
}) => {
  const flag: string | null =
    countryName in COUNTRY_FLAGS_LIST
      ? // @ts-expect-error - COUNTRY_FLAGS_LIST is typed with a subset of COUNTRIES keys
        COUNTRY_FLAGS_LIST[countryName]
      : null;

  return (
    <S.Container isLastOne={isLastOne} isFirst={index === 0}>
      <S.PlanTitleContainer>
        <Typography className="title">
          {TRANSLATED_COUNTRIES[countryName]}
        </Typography>

        {flag && <Icon className="icon" iconPath={flag} />}
      </S.PlanTitleContainer>

      <TextArea
        className="textarea"
        placeholder="План действий"
        name={`countriesToVisitList.${fieldIndex}.text`}
      ></TextArea>
    </S.Container>
  );
};
