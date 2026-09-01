declare module 'react-icons' {
  export interface IconType {
    (props: React.SVGAttributes<SVGElement>): React.ReactElement;
    displayName?: string;
  }
}

declare module 'react-icons/fa' {
  import { IconType } from 'react-icons';
  export const FaGithub: IconType;
  export const FaLinkedin: IconType;
  export const FaEnvelope: IconType;
  export const FaSun: IconType;
  export const FaMoon: IconType;
  export const FaBars: IconType;
  export const FaTimes: IconType;
  export const FaArrowUp: IconType;
  export const FaExternalLinkAlt: IconType;
  export const FaCode: IconType;
  export const FaBriefcase: IconType;
  export const FaCalendarAlt: IconType;
  export const FaMapMarkerAlt: IconType;
  export const FaServer: IconType;
  export const FaBrain: IconType;
  export const FaCogs: IconType;
  export const FaBuilding: IconType;
  export const FaDesktop: IconType;
  export const FaAngleDown: IconType;
  export const FaAngleUp: IconType;
  export const FaPhone: IconType;
  export const FaDownload: IconType;
}
