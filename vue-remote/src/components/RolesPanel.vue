
<script setup lang="ts">
import { computed } from 'vue'

type Language = 'EN' | 'DE'

const props = defineProps<{
  lang: Language
}>()

const translations = {
  EN: {
    leadershipTitle: 'Leadership & Architectural Process',
    leadershipDesc:
      'From hands-on development to technical leadership—I focus on building robust engineering cultures and delivering high-quality web applications.',
    pillars: [
      {
        icon: 'mdi-lightning-bolt',
        title: 'Frontend Architecture',
        description:
          'Designing scalable frontend structures. I focus on creating a balance between modern development speed and architectural stability.',
        tools: ['React', 'Architecture Design', 'Best Practices'],
      },
      {
        icon: 'mdi-account-group',
        title: 'Team Mentorship',
        description:
          'Moving beyond individual contribution to lead teams at Bridge Global and IQness. I focus on bridging the experience gap in AI-driven workflows, ensuring speed doesn’t compromise code integrity.',
        tools: ['Team Lead', 'AI Oversight', 'Knowledge Sharing'],
      },
      {
        icon: 'mdi-shield-check',
        title: 'Quality Governance',
        description:
          'Enforcing high engineering standards through automated gatekeeping. I implement coding standards that the whole team follows to ensure long-term maintainability.',
        tools: ['Husky', 'ESLint', 'Prettier', 'Code Reviews'],
      },
      {
        icon: 'mdi-magnify',
        title: 'QA-Centric Development',
        description:
          'I approach development with a tester’s mindset. By identifying edge cases early, I significantly reduce the bug-count reported by QA teams and ensure smoother release cycles.',
        tools: ['Defensive Coding', 'Unit Testing', 'Regression Prevention'],
      },
      {
        icon: 'mdi-target',
        title: 'Strategic Delivery',
        description:
          'Analyzing client requirements and providing realistic estimations. I manage the lifecycle from initial analysis to final delivery, ensuring milestones are met on time.',
        tools: ['Jira', 'Kanban', 'Estimation', 'Project Planning'],
      },
      {
        icon: 'mdi-message-text',
        title: 'Stakeholder Synergy',
        description:
          'Direct communication with clients and management. I translate complex technical requirements into clear business value and vice versa to prevent communication silos.',
        tools: ['Client Relations', 'Leadership', 'Technical Consulting'],
      },
    ],
    profile: [
      'Strategic Frontend Architect with over a decade of experience bridging the gap between complex client requirements and high-performance technical execution.',
      'My approach goes beyond standard development; I specialize in establishing robust engineering cultures through automated standards (Husky, Linting), rigorous peer reviews, and a test-like-a-QA mindset that drastically reduces regression cycles.',
      'From my leadership origins at Bridge Global to my current architectural role at IQness, I have mastered the art of balancing hands-on development with technical mentorship.',
      'I don’t just deliver features—I manage the entire delivery pipeline: from analyzing client requirements and providing precise estimations to guiding teams through the nuances of AI-assisted development.',
      'I ensure that while AI speeds up our velocity, my architectural oversight maintains the code integrity and best practices that prevent inexperience-driven bugs.',
    ],
  },

  DE: {
    leadershipTitle: 'Führung & Architekturprozess',
    leadershipDesc:
      'Von der praktischen Entwicklung zur technischen Führung – ich konzentriere mich auf den Aufbau robuster Engineering-Kulturen und die Bereitstellung hochwertiger Webanwendungen.',
    pillars: [
      {
        icon: 'mdi-lightning-bolt',
        title: 'Frontend-Architektur',
        description:
          'Entwurf skalierbarer Frontend-Strukturen. Ich konzentriere mich auf die Schaffung eines Gleichgewichts zwischen moderner Entwicklungsgeschwindigkeit und architektonischer Stabilität.',
        tools: ['React', 'Architektur-Design', 'Bewährte Praktiken'],
      },
      {
        icon: 'mdi-account-group',
        title: 'Team-Mentoring',
        description:
          'Über den individuellen Beitrag hinausgehend, um Teams bei Bridge Global und IQness zu führen. Ich konzentriere mich auf die Überbrückung der Erfahrungslücke in KI-gesteuerten Workflows und stelle sicher, dass Geschwindigkeit die Code-Integrität nicht beeinträchtigt.',
        tools: ['Team-Leiter', 'KI-Überwachung', 'Wissensweitergabe'],
      },
      {
        icon: 'mdi-shield-check',
        title: 'Qualitätssteuerung',
        description:
          'Durchsetzung hoher Engineering-Standards durch automatisiertes Gatekeeping. Ich implementiere Coding-Standards, denen das gesamte Team folgt, um langfristige Wartbarkeit zu gewährleisten.',
        tools: ['Husky', 'ESLint', 'Prettier', 'Code Reviews'],
      },
      {
        icon: 'mdi-magnify',
        title: 'QA-zentrierte Entwicklung',
        description:
          'Ich nähere mich der Entwicklung mit der Denkweise eines Testers. Durch frühzeitige Identifizierung von Edge-Cases reduziere ich die Anzahl der von QA-Teams gemeldeten Bugs erheblich und gewährleiste reibungslosere Release-Zyklen.',
        tools: ['Defensives Coding', 'Unit-Tests', 'Regressionsprävention'],
      },
      {
        icon: 'mdi-target',
        title: 'Strategische Lieferung',
        description:
          'Analyse von Kundenanforderungen und Bereitstellung realistischer Schätzungen. Ich verwalte den Lebenszyklus von der ersten Analyse bis zur endgültigen Lieferung und stelle sicher, dass Meilensteine pünktlich erreicht werden.',
        tools: ['Jira', 'Kanban', 'Schätzung', 'Projektplanung'],
      },
      {
        icon: 'mdi-message-text',
        title: 'Stakeholder-Synergie',
        description:
          'Direkte Kommunikation mit Kunden und Management. Ich übersetze komplexe technische Anforderungen in klaren Geschäftswert und umgekehrt, um Kommunikationssilos zu verhindern.',
        tools: ['Kundenbeziehungen', 'Führung', 'Technische Beratung'],
      },
    ],
    profile: [
      'Strategischer Frontend-Architekt mit über einem Jahrzehnt Erfahrung in der Überbrückung der Kluft zwischen komplexen Kundenanforderungen und leistungsstarker technischer Ausführung.',
      'Mein Ansatz geht über die Standardentwicklung hinaus; ich spezialisiere mich auf die Etablierung robuster Engineering-Kulturen durch automatisierte Standards (Husky, Linting), strenge Peer-Reviews und eine test-like-a-QA-Denkweise, die Regressionszyklen drastisch reduziert.',
      'Von meinen Führungsanfängen bei Bridge Global bis zu meiner aktuellen architektonischen Rolle bei IQness habe ich die Kunst beherrscht, praktische Entwicklung mit technischer Mentorschaft zu balancieren.',
      'Ich liefere nicht nur Features – ich verwalte die gesamte Lieferpipeline: von der Analyse von Kundenanforderungen und der Bereitstellung präziser Schätzungen bis zur Führung von Teams durch die Nuancen der KI-unterstützten Entwicklung.',
      'Ich stelle sicher, dass während KI unsere Geschwindigkeit beschleunigt, meine architektonische Überwachung die Code-Integrität und bewährten Praktiken aufrechterhält, die unerfahrenheitsgetriebene Bugs verhindern.',
    ],
  },
} as const

const content = computed(() => translations[props.lang])
</script>

<template>
  <div>
    <!-- Leadership & Architectural Process -->
    <section class="roles-section">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          {{ content.leadershipTitle }}
        </h2>

        <p class="text-medium-emphasis mx-auto px-8">
          {{ content.leadershipDesc }}
        </p>
      </div>

      <v-row>
        <v-col
          v-for="pillar in content.pillars"
          :key="pillar.title"
          cols="12"
          md="6"
          lg="4"
        >
          <v-card
            class="role-card h-100 pa-6"
            rounded="xl"
            variant="outlined"
            elevation="0"
          >
            <div class="d-flex align-center mb-4">
              <v-avatar
                color="blue-lighten-5"
                rounded="lg"
                size="44"
                class="mr-3"
              >
                <v-icon
                  :icon="pillar.icon"
                  color="blue-darken-2"
                  size="24"
                />
              </v-avatar>

              <h3 class="text-subtitle-1 font-weight-bold">
                {{ pillar.title }}
              </h3>
            </div>

            <p class="text-body-2 text-medium-emphasis mb-4">
              {{ pillar.description }}
            </p>

            <div class="d-flex flex-wrap ga-2">
              <v-chip
                v-for="tool in pillar.tools"
                :key="tool"
                size="small"
                variant="tonal"
                color="secondary"
              >
                {{ tool }}
              </v-chip>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- Profile Section -->
    <section class="mt-4 mb-12">
      <v-card
        class="role-card pa-6"
        rounded="lg"
        variant="outlined"
        elevation="0"
      >
        <ul class="profile-list">
          <li
            v-for="(item, index) in content.profile"
            :key="index"
          >
            <span class="profile-bullet">•</span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </v-card>
    </section>
  </div>
</template>

