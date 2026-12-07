import {
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaGlobe,
  FaLinkedin,
  FaWhatsapp
} from 'react-icons/fa';

const icons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  whatsapp: FaWhatsapp,
  mail: FaEnvelope,
  globe: FaGlobe
};

export default function SocialIcon({ iconKey }) {
  const Icon = icons[iconKey];
  return Icon ? <Icon aria-hidden="true" /> : null;
}
