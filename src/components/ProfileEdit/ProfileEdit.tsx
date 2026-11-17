import { useEffect, useMemo, useRef } from "react";
import {
  Controller,
  useFormContext,
  type ControllerRenderProps,
} from "react-hook-form";
import type { FormValues } from "../../modules/Form/Form";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { Badge } from "../common/Badge";
import { Typography } from "../common/Typography";
import { Icon } from "../Icon";
import { TRANSPORT_TYPES } from "./constants";
import * as S from "./ProfileEdit.styled";

type EditableTagsProps = Pick<
  ControllerRenderProps<FormValues, "tags">,
  "value" | "onChange" | "onBlur" | "ref"
>;

const EditableTags = ({
  value,
  onChange,
  onBlur,
  ref: fieldRef,
}: EditableTagsProps) => {
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (element && element.textContent !== value) {
      element.textContent = value;
    }
  }, [value]);

  return (
    <span
      ref={(node) => {
        elementRef.current = node;
        fieldRef(node);
      }}
      className="tags"
      role="textbox"
      aria-label="Теги"
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onInput={(event) => onChange(event.currentTarget.textContent ?? "")}
      onBlur={onBlur}
    />
  );
};

export const ProfileEdit = () => {
  const { mobile, tablet, desktop } = useGetResolution();
  const { control } = useFormContext<FormValues>();

  const avatar = useMemo(() => {
    if (desktop) {
      return "/image/form-desktop-asset.png";
    }

    if (tablet) {
      return "/image/form-tablet-asset.jpg";
    }

    return "/image/form-mobile-asset.jpg";
  }, [mobile, tablet, desktop]);

  const transportContent = (
    <S.TransportTypesList>
      <S.EntityContainerTags>
        <Typography className="title">ТРАНСПОРТ</Typography>
        <S.EntityListTransport>
          <S.TransportContainer transportTypes={TRANSPORT_TYPES}>
            {Object.keys(TRANSPORT_TYPES).map((type) => (
              <S.TransportType key={type}>
                <Icon
                  iconName={`/icons/${type.toLowerCase()}.svg`}
                  className={type}
                />
              </S.TransportType>
            ))}
          </S.TransportContainer>
        </S.EntityListTransport>
      </S.EntityContainerTags>
    </S.TransportTypesList>
  );

  const renderContainer = () => {
    const content = (
      <>
        <S.EntityContainer>
          <Typography className="title">ТЭГИ</Typography>
          <S.EntityList>
            <Controller
              control={control}
              name="tags"
              render={({ field }) => <EditableTags {...field} />}
            />
          </S.EntityList>
        </S.EntityContainer>

        {desktop && transportContent}
      </>
    );

    return desktop ? (
      <S.DesktopMainProfileDataContainer>
        {content}
      </S.DesktopMainProfileDataContainer>
    ) : (
      content
    );
  };

  return (
    <S.Container>
      <S.PatternContainer>
        <S.ProfilePattern>
          <Typography className="header-text" variant="h2">
            Направления
          </Typography>
        </S.ProfilePattern>
        {!desktop && <S.YellowPattern />}
      </S.PatternContainer>

      <S.ProfileContainer>
        <S.ProfileStatus>
          <Badge
            level={80}
            size={desktop ? 95 : 100}
            textSize="medium"
            strokeWidth={desktop ? 2 : 3}
            isEmpty
            className="profile-badge"
          />

          {tablet && transportContent}

          <img className="profile-picture" alt="profile picture" src={avatar} />
        </S.ProfileStatus>

        <button className="change-photo-btn">сменить фото</button>

        {renderContainer()}

        {mobile && transportContent}
      </S.ProfileContainer>
    </S.Container>
  );
};
