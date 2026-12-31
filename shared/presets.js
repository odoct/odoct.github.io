/* Specialty presets for instant clinic setup (Dental, Physiotherapy, Dermatology).
 * Override any field inside window.CLINIC_CONFIG per clinic page.
 */
window.CLINIC_PRESETS = {
  dental: {
    theme: "dental",
    categoryLabel: "Dental",
    treatments: [
      {
        id: "consultation",
        name: "Checkup & X-Ray",
        shortLabel: "Checkup",
        desc: "Oral exam, digital X-ray, and clear treatment plan.",
        icon: "shield"
      },
      {
        id: "cleaning",
        name: "Scaling & Cleaning",
        shortLabel: "Cleaning",
        desc: "Gentle plaque, tartar, and surface stain removal.",
        icon: "sparkle"
      },
      {
        id: "root-canal",
        name: "Root Canal",
        shortLabel: "Root Canal",
        desc: "Single-sitting pain relief and tooth saving care.",
        icon: "pulse"
      },
      {
        id: "whitening",
        name: "Teeth Whitening",
        shortLabel: "Whitening",
        desc: "In-clinic shade brightening with enamel care.",
        icon: "sun"
      },
      {
        id: "aligners",
        name: "Braces & Aligners",
        shortLabel: "Aligners",
        desc: "Clear aligner consults and teen or adult braces.",
        icon: "smile"
      },
      {
        id: "implants",
        name: "Crowns & Implants",
        shortLabel: "Implants",
        desc: "Long-lasting caps and single-tooth replacements.",
        icon: "layers"
      }
    ],
    slots: [
      { id: "today-morning", label: "Today Morning", time: "10 AM to 1 PM" },
      { id: "today-evening", label: "Today Evening", time: "4 PM to 8 PM" },
      { id: "tomorrow", label: "Tomorrow", time: "Pick a preferred time" }
    ]
  },

  physiotherapy: {
    theme: "physiotherapy",
    categoryLabel: "Physiotherapy",
    treatments: [
      {
        id: "assessment",
        name: "Pain Assessment",
        shortLabel: "Assessment",
        desc: "Movement check and targeted recovery plan.",
        icon: "activity"
      },
      {
        id: "back-neck",
        name: "Back & Neck Pain",
        shortLabel: "Back / Neck",
        desc: "Manual therapy for stiffness, disc, and posture pain.",
        icon: "spine"
      },
      {
        id: "sports-rehab",
        name: "Sports Injury Rehab",
        shortLabel: "Sports Rehab",
        desc: "Sprain, strain, and return-to-sport strengthening.",
        icon: "zap"
      },
      {
        id: "joint-care",
        name: "Knee & Shoulder Care",
        shortLabel: "Knee / Shoulder",
        desc: "Mobility work for frozen shoulder and joint pain.",
        icon: "target"
      },
      {
        id: "post-surgery",
        name: "Post-Surgery Rehab",
        shortLabel: "Post-Op Rehab",
        desc: "Guided recovery after ACL, knee, or spine surgery.",
        icon: "shield"
      },
      {
        id: "dry-needling",
        name: "Dry Needling",
        shortLabel: "Dry Needling",
        desc: "Trigger point release for tight muscles.",
        icon: "pulse"
      }
    ],
    slots: [
      { id: "today-morning", label: "Today Morning", time: "8 AM to 12 PM" },
      { id: "today-evening", label: "Today Evening", time: "4 PM to 8 PM" },
      { id: "tomorrow", label: "Tomorrow", time: "Pick a preferred time" }
    ]
  },

  dermatology: {
    theme: "dermatology",
    categoryLabel: "Dermatology",
    treatments: [
      {
        id: "skin-consult",
        name: "Skin Consultation",
        shortLabel: "Skin Consult",
        desc: "Doctor review for rashes, allergies, or skin goals.",
        icon: "shield"
      },
      {
        id: "acne-care",
        name: "Acne & Scar Care",
        shortLabel: "Acne Care",
        desc: "Medical plans for breakouts, marks, and texture.",
        icon: "sparkle"
      },
      {
        id: "hair-fall",
        name: "Hair Fall Review",
        shortLabel: "Hair Fall",
        desc: "Scalp check and root-cause plan for thinning hair.",
        icon: "feather"
      },
      {
        id: "pigmentation",
        name: "Pigmentation Care",
        shortLabel: "Pigmentation",
        desc: "Safe brightening for tanning, melasma, and spots.",
        icon: "sun"
      },
      {
        id: "laser-reduction",
        name: "Laser Hair Reduction",
        shortLabel: "Laser Care",
        desc: "Dermatologist-guided sessions for Indian skin tones.",
        icon: "zap"
      },
      {
        id: "pediatric-skin",
        name: "Eczema & Allergy",
        shortLabel: "Allergy Care",
        desc: "Relief plans for dry skin, itching, and flare-ups.",
        icon: "droplet"
      }
    ],
    slots: [
      { id: "today-morning", label: "Today Morning", time: "10:30 AM to 1 PM" },
      { id: "today-evening", label: "Today Evening", time: "5 PM to 8 PM" },
      { id: "tomorrow", label: "Tomorrow", time: "Pick a preferred time" }
    ]
  }
};
