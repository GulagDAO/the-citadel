# The Citadel

## Overview
A single-page React application with a fortress-inspired aesthetic featuring a centered, responsive grid-based navigation system for various NFT-related portals in the DAO Protectorate style.

## Visual Design
- Citadel-inspired aesthetic with metallic or fortress-like design elements
- Warm internal glow effects throughout the interface
- Dark steel tones with accent lighting
- Glowing metallic tones for interactive elements
- DAO Protectorate styling approach with balanced visual hierarchy

## Authentication
- Internet Identity integration for standard ecosystem login
- Login/logout toggle functionality accessible from the top title bar

## Layout Structure

### Title Bar
- Application title: "The Citadel: An NFT Forge / Each NFT a coded artifact of purpose and sacrifice" with distinctive branding
- Internet Identity login/logout toggle button with status display
- Fixed position at the top of the page, sticking to viewport top
- Full width spanning with centered content alignment
- Glowing accents matching the fortress theme

### Centered Responsive Grid Navigation
A structured, centered grid layout with proper horizontal and vertical centering within the viewport containing four visually distinct interactive cards:

1. **Freedom Ledger** - NFT Marketplace
2. **The Echo Chamber** - Creator's Portal
3. **The Forge** - Mission NFT Minting
4. **The Archive of Liberation** - NFT Analytics

#### Grid Layout Requirements:
- **Desktop**: 2 cards in the first row, 2 cards in the second row
- **Mobile**: Responsive adaptation maintaining readability
- Centered both horizontally and vertically within the viewport
- Equal spacing and margins between all cards
- Consistent card sizing and alignment

Each grid card should have:
- Dark steel fortress-style appearance with glowing metallic tones
- Clear section title and visual identity
- Interactive hover animations with glow effects
- Clickable functionality
- Consistent spacing and alignment within the centered grid
- Balanced distribution with proper visual hierarchy

## Functionality
- All grid cards trigger popup modals when clicked
- Modal content displays: "Waiting for future development."
- Modal should match the overall Citadel aesthetic with dark fortress theme
- Close button functionality for modals

## Responsive Design
- Centered grid layout adapts to different screen sizes
- Grid maintains proper centering on both desktop and mobile viewports
- Cards resize appropriately while maintaining visual hierarchy and readability
- Equal spacing and margins preserved across all device sizes
- Responsive grid system ensures optimal display and centering on all screen sizes

## Technical Requirements
- Single-page application (no routing needed)
- Fully responsive centered grid system with proper alignment and margins
- Smooth animations and transitions for hover effects
- Internet Identity authentication integration
- DAO Protectorate style implementation
- Content language: English

## Backend Requirements
- Internet Identity authentication handling
- No data persistence required for this initial version
