import { FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import type { NavLink, PersonalDetails, SocialLink } from '../types'

export const personal: PersonalDetails = {
  name: 'Sneha S.',
  firstName: 'Sneha',
  role: 'Web Developer',
  roles: ['Web Developer'],
  location: 'Thiruvananthapuram, Kerala',
  education: 'MSc Computer Science with specialization in AI',
  email: 'snehas012004@gmail.com',
  linkedin: 'https://linkedin.com/in/snehamasterscs',
  // Add your profile URLs here when ready. Empty links render as inactive.
  github: '',
  instagram: '',
  resumeUrl: '/resume.pdf',
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
]

export const sectionIds = ['home', 'about', 'journey', 'skills', 'projects', 'contact']

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: personal.linkedin, icon: FiLinkedin },
  { label: 'Instagram', href: personal.instagram || undefined, icon: FiInstagram },
  { label: 'GitHub', href: personal.github || undefined, icon: FiGithub },
]

export const contactSocialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: personal.linkedin, icon: FiLinkedin },
  { label: 'GitHub', href: personal.github || undefined, icon: FiGithub },
  { label: 'Instagram', href: personal.instagram || undefined, icon: FiInstagram },
  { label: 'Email', href: `mailto:${personal.email}`, icon: FiMail },
]
