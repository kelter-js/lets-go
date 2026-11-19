export interface FollowerCardProps {
  level: number;
  name: string;
  avatar: string;
  flags: { src: string; name: string }[];
  tags: string[];
  isOnline: boolean;
  transportTypes: TransportTypes;
}

export interface TransportTypes {
  Air: boolean;
  Bicycle: boolean;
  Bus: boolean;
  Run: boolean;
}

export interface HoveredItemData {
  domElement: HTMLElement;
  text: string;
}
