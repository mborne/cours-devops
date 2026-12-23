---
marp: true
theme: cours
paginate: true
lang: fr
title: DevOps dans le cloud
footer: Introduction à la méthode DevOps — Mickaël Borne — mars 2025
---

<!-- _class: title -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

###### Introduction à la méthode DevOps

# DevOps **dans le cloud**

mars 2025

Mickaël Borne

---

## Plan

1. [La variété des offres](#la-variété-des-offres)
2. [La variété des services supports](#la-variété-des-services-supports)
3. [L'automatisation avec Terraform](#lautomatisation-avec-terraform)
4. [Rendre ses applications cloud ready](#rendre-ses-applications-cloud-ready)

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 01

# **La variété des offres**

---

<!-- _class: dense -->

## La variété des offres


### Plusieurs options possibles...

Vous remarquerez que **nous nous sommes concentrés jusque là sur DevOps soit en contexte VM, soit en contexte Docker, soit en contexte Kubernetes**.

Pour déployer une application, nous pourrons aussi **hybrider les offres** avec plusieurs choix possibles :

- **IaaS** où nous disposerons de VM avec un contrôle complet.
- **CaaS** où nous déploierons des conteneurs.
- **PaaS** où nous fournirons le code de l'application.
- **FaaS** où nous fournirons de simples fonctions.
- **SaaS** où nous disposerons de services prêt à l'emploi.

---

## La variété des offres

### Quelle offre choisir?

Il n'est pas évident de répondre dans l'absolu à cette question. Il semble raisonnable de **traiter au cas par cas en fonction de la nature des services de l'application**.

---

<!-- _class: dense -->

## La variété des offres

### Cas des services de stockage


A titre d'exemple, pour les **services de stockage** tel PostgreSQL, il peut être pertinent de choisir entre une approche **IaaS ou SaaS** (ex : PostgreSQL géré par l'hébergeur) à moins d'avoir des données jetables (base de diffusion) ou une maîtrise absolue de Kubernetes.

En déployant les services de stockage en amont du déploiement des applications :

- Les services applicatifs deviennent sans état (ils sont externalisés dans les services de stockage)
- La charge de déploiement des applicatifs est allégée (les services de stockage deviennent des services managés du point de vue des développeurs)
- Il est plus simple de mettre en oeuvre des plans de sauvegarde et plan de reprise d'activité

---

## La variété des offres

### Cas des services applicatifs

Le choix peut alors se faire entre **FaaS, PaaS et CaaS** pour les **services applicatifs** en fonction de leur complexité.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 02

# **La variété des services supports**

---

## La variété des services supports

### Des services supports fonctions des fournisseurs

**En fonction des hébergeurs, nous ne disposerons pas des mêmes services supports** par exemple pour :

- La gestion des utilisateurs et de leurs droits de gestion de l'infrastructure (IAM)
- La gestion des journaux applicatifs
- La supervision système
- La maîtrise des coûts (projets, labels, quotas,...)

En outre, **certaines offres seront plus "clé en main" que d'autres** (ex : collecte des logs pré-configurée) ce qui impliquera une **complexité de mise en oeuvre variable selon l'hébergeur**.

---

## La variété des services supports

### De nombreuses solutions complémentaires disponibles

Nous remarquerons avec [landscape.cncf.io](https://landscape.cncf.io/) que nous disposerons de nombreuses solutions *cloud ready* sur lesquelles nous appuyer pour construire notre zone d'hébergement cloud.

Nous conviendrons que ce foisonnement de solutions ne facilitera pas le choix d'une solution pour répondre à une problématique.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 03

# **L'automatisation avec Terraform**

---

## L'automatisation avec Terraform

Nous nous appuierons sur le dépôt [mborne/gke-playground](https://github.com/mborne/gke-playground#gke-playground) pour illustrer la **capacité de Terraform à automatiser la gestion de plusieurs types de ressources avec éventuellement plusieurs fournisseurs**.

Nous inspecterons au passage Google Kubernetes Engine (GKE) où nous trouverons plusieurs éléments pré-configurés :

- L'authentification basée sur l'IAM
- La récupération des logs
- La récupération des métriques systèmes

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 04

# **Rendre ses applications cloud ready**

---

## Rendre ses applications cloud ready

A l'échelle des applications, **respecter [les 12 facteurs](https://mborne.github.io/devops/cloud/12-facteurs/)** mis en avant par [Heroku](https://www.heroku.com/) sera un bon point de départ pour :

- **Pouvoir déployer facilement une application**
- **Adapter l'infrastructure à la charge**
- **Faciliter l'exploitation**
- **Pouvoir choisir librement le mode d'hébergement**

Pour les nouvelles applications, il sera intéressant d'**avoir connaissance de ces règles de conception dès la construction**. Pour les autres, il sera intéressant de tendre progressivement vers cet idéal.

---

<!-- _class: end -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

# **Merci**

[Sommaire du cours](../index.md#2) · [Annexes et références](https://mborne.github.io/devops/)
