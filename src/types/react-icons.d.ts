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
  export const FaPaperPlane: IconType;
  export const FaPhone: IconType;
  export const FaMapMarkerAlt: IconType;
  export const FaBriefcase: IconType;
  export const FaCalendarAlt: IconType;
  export const FaCheckCircle: IconType;
  export const FaHeart: IconType;
  export const FaArrowUp: IconType;
  export const FaExternalLinkAlt: IconType;
  export const FaFilter: IconType;
  export const FaCode: IconType;
  export const FaUsers: IconType;
  export const FaRocket: IconType;
  export const FaChartLine: IconType;
  export const FaDownload: IconType;
}
