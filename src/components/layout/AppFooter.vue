<script setup>
import { computed } from 'vue';

const ano = computed(() => new Date().getFullYear());
</script>

<template>
  <footer>
    <div class="rodape">
      <div class="rodape-frutas" aria-hidden="true">
     
       
        
      
        <a
          href="https://www.instagram.com/cajutec_/"
          target="_blank"
          rel="noopener"
          title="Instagram da Caju TEC"
          aria-label="Instagram da Caju TEC (abre em nova aba)"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
          </svg>
        </a>
        <a
          href="https://app.cajutec.com.br/"
          target="_blank"
          rel="noopener"
          title="Site oficial da Caju TEC"
          aria-label="Site oficial da Caju TEC (abre em nova aba)"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.7 4 5.6 4 9s-1.5 6.3-4 9c-2.5-2.7-4-5.6-4-9s1.5-6.3 4-9z" />
          </svg>
        </a>
      </div>
    </div>
    <div class="rodape-nota">
      feito à mão, com caju e café — digite <b>caju</b> em qualquer lugar e veja o que acontece - 2026
    </div>
  </footer>
</template>
