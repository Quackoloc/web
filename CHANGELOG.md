# [1.7.0](https://github.com/Quackoloc/web/compare/v1.6.0...v1.7.0) (2025-08-22)


### Features

* **auth:** add register form ([cb81c0f](https://github.com/Quackoloc/web/commit/cb81c0f79a8575c97c44ff2f612314e2144ea9b6))
* **colocation:** add create colocation form & generate invitation code button ins settings ([e6caa71](https://github.com/Quackoloc/web/commit/e6caa71b8fa7faf2029ac02bb62169f092f1e891))
* **login:** add redirect button to register page in login page ([edf377e](https://github.com/Quackoloc/web/commit/edf377e6887ff765535bc60fd7c2865570138fd8))
* **tasks:** [QUAC-80] Je veux pouvoir paramétrer les tâches récurrentes de ma colocation ([f6829c8](https://github.com/Quackoloc/web/commit/f6829c863ef30dbae2fda6ee66c873dbb9102df1))
* **tests:** add unit tests on stores ([ccc8a88](https://github.com/Quackoloc/web/commit/ccc8a8850c4209834dfaa6e123e5aa608d7977b3))
* **user:** [QUAC-76] ETQU, je veux pouvoir mettre à jour mon mot de passe ([4a5c672](https://github.com/Quackoloc/web/commit/4a5c6721f1de027b8a34ca26db1eea84bf9da6f4))

# [1.6.0](https://github.com/Quackoloc/web/compare/v1.5.0...v1.6.0) (2025-08-07)


### Bug Fixes

* **i18n:** [QUAC-72] Fix le nom des routes dans la navbar (i18n) ([2346542](https://github.com/Quackoloc/web/commit/2346542d3c6d36304cc8e340b4d2c8f58167ddd4))


### Features

* **settings:** [QUAC-69] ETQU, je veux pouvoir visualiser la liste des membres de la colocation ([278ef33](https://github.com/Quackoloc/web/commit/278ef331617fba565f834d49dbe65ac90eb59eba))
* **user:** [QUAC-74] ETQU, je veux pouvoir mettre à jour mon profil ([4ca6052](https://github.com/Quackoloc/web/commit/4ca6052df61fc8501c3d883e1a08c15df6948c83))
* **ux:** disable zoom/pinch on mobile ([1383a37](https://github.com/Quackoloc/web/commit/1383a37911b61aede3b0e8315813a6280938b27e))

# [1.5.0](https://github.com/Quackoloc/web/compare/v1.4.0...v1.5.0) (2025-08-05)


### Bug Fixes

* **a11y:** fix accessibility errors ([9197db0](https://github.com/Quackoloc/web/commit/9197db075ab47fd80db77c5f78433b48fa0523fd))


### Features

* **a11y:** [QUAC-59] Ajouter les règles ESLint pour l'accessibilité ([1f4238a](https://github.com/Quackoloc/web/commit/1f4238a755d39c1b37a498bf846cd19f4f46d8ef))
* **ci:** [QUAC-55] Lancer les tests / check lint / check format à chaque push sur le repo distant ([7d76abb](https://github.com/Quackoloc/web/commit/7d76abbab5a628b83be9f120798e4baeffe806b1))
* **i18n:** [QUAC-66] Repasse i18n front ([f3232fd](https://github.com/Quackoloc/web/commit/f3232fd13f092e4a6d83aadf15d36c5bc716ced0))
* **task:** [QUAC-56] ETQU, je veux pouvoir modifier une tâche ménagère existante ([3b85a3f](https://github.com/Quackoloc/web/commit/3b85a3ffb53b60bbb4d1e320e40c9ee8e501cd57))
* **task:** [QUAC-60] ETQU, je veux pouvoir supprimer une tâche ([ad640b8](https://github.com/Quackoloc/web/commit/ad640b88f04942f3500507241a54252ee07bcde9))

# [1.4.0](https://github.com/Quackoloc/web/compare/v1.3.2...v1.4.0) (2025-07-18)


### Bug Fixes

* **app:** remove unused code & date <=> string to build ([b7330d2](https://github.com/Quackoloc/web/commit/b7330d2039bf3e0db5ebc1449ed77508d96ef944))
* **format:** reformat with prettier + fix eslint problems ([bcb20b7](https://github.com/Quackoloc/web/commit/bcb20b74a9cf46e24a742884e50e31a32bc60925))
* **task:** remove url param when task is closed ([e1e455f](https://github.com/Quackoloc/web/commit/e1e455fcde9da7fc3933ecc47a7d03e8e9cce6e6))
* **task:** update create colocation task button color ([bd67441](https://github.com/Quackoloc/web/commit/bd6744119f60de3075cef43a4c46cd83a55abf43))


### Features

* **app:** enlarge viewport size for PWA ([9b79041](https://github.com/Quackoloc/web/commit/9b790412270c71ac7ae62d84f3701dfac093d19b))
* **ci:** add prettier & ESLint check ([f8900b2](https://github.com/Quackoloc/web/commit/f8900b267e6dcd4169336203f201751e575ce51f))
* **pwa:** add vue config to support PWA ([b50e364](https://github.com/Quackoloc/web/commit/b50e3646b9d52c4fdbb09522cc1aebe4caf9fca2))
* **tasks:** [QUAC-50] add components to create tasks ([5377e37](https://github.com/Quackoloc/web/commit/5377e374eae5d09d2a3d220e4b0576004444ce35))
* **tasks:** [QUAC-52] Ajouter un l'id en param dans l'url pour ouvrir la tâche ([3701efe](https://github.com/Quackoloc/web/commit/3701efee2578484c0534757a6e78d83f9e696e38))
* update login page ([e7a5c16](https://github.com/Quackoloc/web/commit/e7a5c16e85d40a7dea507ad6b8eb783b9725a0f5))

## [1.3.2](https://github.com/Quackoloc/web/compare/v1.3.1...v1.3.2) (2025-06-24)


### Bug Fixes

* **ci:** update ci filename ([a3c8b67](https://github.com/Quackoloc/web/commit/a3c8b67f096a6ea2c47e2176ccd2868d3c97d7dd))

## [1.3.1](https://github.com/Quackoloc/web/compare/v1.3.0...v1.3.1) (2025-06-24)


### Bug Fixes

* **task:** improve mobile UI ([ae54357](https://github.com/Quackoloc/web/commit/ae54357a4a34ea6e8de28ab245a1014100efe2b7))

# [1.3.0](https://github.com/Quackoloc/web/compare/v1.2.0...v1.3.0) (2025-06-15)


### Features

* **auth:** implement logout route ([a0c75d2](https://github.com/Quackoloc/web/commit/a0c75d299a81a62568033f57082388646d944d75))
* **task:** [QUAC-51] Créer les composants d'affichage d'une tâche ([c4201af](https://github.com/Quackoloc/web/commit/c4201afd6bbbebeac67f1247776c159ede5631f3))
* **task:** Add task component & drag & drop + update task status ([519721f](https://github.com/Quackoloc/web/commit/519721f38dbae8f710da4fcf32321fe2c4341ff1))

# [1.2.0](https://github.com/Quackoloc/web/compare/v1.1.0...v1.2.0) (2025-06-14)


### Features

* **colocation:** [QUAC-46] Ajouter un membre à la colocation ([b786938](https://github.com/Quackoloc/web/commit/b7869380a4d6c44a51412408673217a9003b2fd6))

# [1.1.0](https://github.com/Quackoloc/web/compare/v1.0.0...v1.1.0) (2025-06-13)


### Features

* **auth:** update auth method (use cookie instead of returning the tokens in the json response) ([46333ff](https://github.com/Quackoloc/web/commit/46333ff423330b8621677bf64592e5b1ff8ce4bf))

# 1.0.0 (2025-06-11)


### Bug Fixes

* **router:** redirect to correct colocation from /colocations ([d8cfc0c](https://github.com/Quackoloc/web/commit/d8cfc0c21be8c451642fdb33f03ebbb5fe9d4f3c))


### Features

* **auth:** [QUAC-7]: ETQU, je peux m'inscrire et me connecter ([a0f9287](https://github.com/Quackoloc/web/commit/a0f9287f63a87401799bdbb1343165e9e605ca44))
* **auth:** refonte login page ([4bfdf32](https://github.com/Quackoloc/web/commit/4bfdf329b6026eb73943d8e172aea0b5efda6b24))
* **colocation:** add routing and pages for colocations ([3c26a2f](https://github.com/Quackoloc/web/commit/3c26a2f9a80c5daf012024f4f99422626ff71a40))
