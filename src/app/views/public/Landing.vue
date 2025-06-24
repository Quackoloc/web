<template>
  <div class="min-h-screen bg-gradient-to-b from-base-100 to-base-200">
    <!-- Navigation -->
    <div class="navbar bg-base-100/80 backdrop-blur-md fixed w-full z-50 border-b border-base-200">
      <div class="container mx-auto flex items-center justify-between">
        <a class="text-2xl font-bold text-primary">Quackoloc</a>
        <div class="hidden lg:flex items-center gap-6">
          <a href="#features" class="link link-hover">Fonctionnalités</a>
          <a href="#pricing" class="link link-hover">Tarifs</a>
          <router-link to="/login" class="link link-hover">Connexion</router-link>
          <router-link to="/register" class="btn btn-primary">S'inscrire</router-link>
        </div>
        <div class="lg:hidden">
          <div class="dppropdown dropdown-end">
            <label tabindex="0" class="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabindex="0"
              class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              <li><a href="#features">Fonctionnalités</a></li>
              <li><a href="#pricing">Tarifs</a></li>
              <li><router-link to="/login">Connexion</router-link></li>
              <li><router-link to="/register">S'inscrire</router-link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Hero Section -->
    <div class="hero min-h-screen pt-16 pb-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div class="hero-content text-center px-4 relative z-10">
        <div class="max-w-4xl">
          <div class="badge badge-primary mb-6">La solution de gestion de colocation</div>
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            Gérez votre <span class="text-primary">colocation</span> en toute simplicité
          </h1>
          <p class="text-lg md:text-xl mb-8">
            Simplifiez la gestion de votre colocation : charges, factures, tâches ménagères et plus
            encore. Tout au même endroit.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link to="/register" class="btn btn-primary btn-lg w-full sm:w-auto">
              Commencer gratuitement
            </router-link>
            <a href="#demo" class="btn btn-outline btn-lg w-full sm:w-auto">
              <span>Voir la démo</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clip-rule="evenodd"
                />
              </svg>
            </a>
          </div>
          <div class="mt-12 flex flex-col sm:flex-row items-center gap-8 justify-center">
            <div class="avatar-group -space-x-4">
              <div class="avatar">
                <div class="w-10">
                  <img src="https://i.pravatar.cc/150?img=1" alt="User" />
                </div>
              </div>
              <div class="avatar">
                <div class="w-10">
                  <img src="https://i.pravatar.cc/150?img=2" alt="User" />
                </div>
              </div>
              <div class="avatar">
                <div class="w-10">
                  <img src="https://i.pravatar.cc/150?img=3" alt="User" />
                </div>
              </div>
            </div>
            <div><span class="font-semibold">+10,000</span> colocations gérées</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div id="features" class="py-20 bg-base-100">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Tout ce dont vous avez besoin pour gérer votre colocation
          </h2>
          <p class="text-lg md:text-xl max-w-2xl mx-auto">
            Une suite complète d'outils pour simplifier la gestion de votre colocation au quotidien
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
            <div class="card-body">
              <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <h3 class="card-title">Gestion des charges</h3>
              <p>
                Suivez et partagez facilement les charges communes : électricité, eau, internet et
                plus encore.
              </p>
            </div>
          </div>
          <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
            <div class="card-body">
              <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 class="card-title">Tâches ménagères</h3>
              <p>
                Organisez et suivez les tâches ménagères avec un planning rotatif et des rappels
                automatiques.
              </p>
            </div>
          </div>
          <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
            <div class="card-body">
              <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 class="card-title">Communication</h3>
              <p>
                Communiquez facilement avec vos colocataires via notre messagerie intégrée et
                partagez les informations importantes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pricing Section -->
    <div id="pricing" class="py-20 bg-base-200">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">Des tarifs simples et transparents</h2>
          <p class="text-lg md:text-xl max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h3 class="card-title justify-center">Gratuit</h3>
              <div class="text-4xl font-bold text-center mb-6">
                0€<span class="text-base-content/70 text-lg font-normal">/mois</span>
              </div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Recherche de base</span>
                </li>
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>5 messages/mois</span>
                </li>
              </ul>
              <router-link to="/register" class="btn btn-outline w-full"> Commencer </router-link>
            </div>
          </div>
          <div class="card bg-base-100 shadow-xl border-2 border-primary relative">
            <div class="badge badge-primary absolute -top-4 left-1/2 transform -translate-x-1/2">
              Populaire
            </div>
            <div class="card-body">
              <h3 class="card-title justify-center">Premium</h3>
              <div class="text-4xl font-bold text-center mb-6">
                9.99€<span class="text-base-content/70 text-lg font-normal">/mois</span>
              </div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Tout le plan Gratuit</span>
                </li>
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Messages illimités</span>
                </li>
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Recherche avancée</span>
                </li>
              </ul>
              <router-link to="/register" class="btn btn-primary w-full"> Commencer </router-link>
            </div>
          </div>
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h3 class="card-title justify-center">Pro</h3>
              <div class="text-4xl font-bold text-center mb-6">
                19.99€<span class="text-base-content/70 text-lg font-normal">/mois</span>
              </div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Tout le plan Premium</span>
                </li>
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Support prioritaire</span>
                </li>
                <li class="flex items-center gap-2">
                  <svg
                    class="w-5 h-5 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Statistiques avancées</span>
                </li>
              </ul>
              <router-link to="/register" class="btn btn-outline w-full"> Commencer </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="py-20 bg-base-100">
      <div class="container mx-auto px-4">
        <div class="hero bg-primary/10 rounded-3xl">
          <div class="hero-content text-center py-12 px-4">
            <div class="max-w-2xl">
              <h2 class="text-3xl md:text-4xl font-bold mb-4 text-base-content">
                Prêt à simplifier la gestion de votre colocation ?
              </h2>
              <p class="mb-8 text-base md:text-lg text-base-content/80">
                Rejoignez des milliers de colocations et gérez votre quotidien en toute simplicité.
              </p>
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <router-link to="/register" class="btn btn-primary btn-lg w-full sm:w-auto">
                  Créer un compte gratuit
                </router-link>
                <a href="#demo" class="btn btn-outline btn-primary btn-lg w-full sm:w-auto">
                  Voir la démo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="footer p-10 bg-base-200 text-base-content">
      <div class="container mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div class="text-2xl font-bold text-primary mb-4">Quackoloc</div>
            <p>La meilleure façon de trouver votre colocation idéale.</p>
          </div>
          <div class="flex flex-col">
            <h4 class="footer-title">Produit</h4>
            <div class="flex flex-col gap-2">
              <a href="#features" class="link link-hover">Fonctionnalités</a>
              <a href="#pricing" class="link link-hover">Tarifs</a>
              <a href="#" class="link link-hover">FAQ</a>
            </div>
          </div>
          <div class="flex flex-col">
            <h4 class="footer-title">Entreprise</h4>
            <div class="flex flex-col gap-2">
              <a href="#" class="link link-hover">À propos</a>
              <a href="#" class="link link-hover">Blog</a>
              <a href="#" class="link link-hover">Contact</a>
            </div>
          </div>
          <div class="flex flex-col">
            <h4 class="footer-title">Légal</h4>
            <div class="flex flex-col gap-2">
              <a href="#" class="link link-hover">Conditions d'utilisation</a>
              <a href="#" class="link link-hover">Politique de confidentialité</a>
              <a href="#" class="link link-hover">Cookies</a>
            </div>
          </div>
        </div>
        <div class="divider"></div>
        <div class="text-center">
          <p>© 2024 Quackoloc. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
  // No additional setup needed for this component
</script>

<style scoped>
  .bg-grid-pattern {
    background-image:
      radial-gradient(
        circle at center,
        rgba(255, 255, 255, 0.8) 0%,
        rgba(255, 255, 255, 0.2) 50%,
        transparent 100%
      ),
      linear-gradient(to right, currentColor 1px, transparent 1px),
      linear-gradient(to bottom, currentColor 1px, transparent 1px);
    background-size:
      150% 150%,
      40px 40px,
      40px 40px;
    background-position:
      center center,
      center center,
      center center;
  }

  :global(html) {
    scroll-behavior: smooth;
  }
</style>
