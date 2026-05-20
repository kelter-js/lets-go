import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { Typography } from "../common/Typography";
import {
  Container,
  PatternContainer,
  ProfileContainer,
  ProfilePattern,
  ProfileStatus,
  YellowPattern,
} from "./ProfileEdit.styled";

export const ProfileEdit = () => {
  return (
    <Container>
      <PatternContainer>
        <ProfilePattern>
          <Typography className="header-text" variant="h2">
            Направления
          </Typography>
        </ProfilePattern>
        <YellowPattern />
      </PatternContainer>

      {/* mock */}
      <ProfileContainer>
        <ProfileStatus>
          <Badge
            level={80}
            size={100}
            textSize="medium"
            strokeWidth={3}
            isEmpty
          />
          <img alt="profile picture" src="/image/form-mobile-asset.jpg" />
        </ProfileStatus>

        <button className="change-photo-btn">сменить фото</button>
      </ProfileContainer>
    </Container>
  );
};
