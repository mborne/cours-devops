---
marp: true
theme: cours
paginate: true
lang: fr
title: Les origines de DevOps
footer: Introduction à la méthode DevOps — Mickaël Borne — mars 2025
---

<!-- _class: title -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

###### Introduction à la méthode DevOps

# Les origines **de DevOps**

mars 2025

Mickaël Borne

---

<!-- _class: columns -->

## Plan

<div class="col">

1. [La démocratisation d'internet](#la-démocratisation-dinternet)
2. [Les géants du web](#les-géants-du-web)
3. [L'agilité dans les développements](#lagilité-dans-les-développements)
4. [La gestion des sources](#la-gestion-des-sources)
5. [L'automatisation des tests sur le code](#lautomatisation-des-tests-sur-le-code)
6. [L'intégration continue](#lintégration-continue)

</div>
<div class="col">

7. [La virtualisation](#la-virtualisation)
8. [La démocratisation du cloud](#la-démocratisation-du-cloud)
9. [La diversification des offres cloud](#la-diversification-des-offres-cloud)
10. [Les limites de l'exploitation traditionnelle](#les-limites-de-lexploitation-traditionnelle)
11. [La naissance du terme DevOps](#la-naissance-du-terme-devops)

</div>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 01

# **La démocratisation d'internet**

---

## La démocratisation d'internet

La fin des années 90 marque le début de la démocratisation d'internet :

<div class="center">

![h:300px](../img/credoc-internet-historique.png)

</div>

Le **nombre de clients potentiels** pour une application en ligne suivra cette courbe.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 02

# **Les géants du web**

---

## Les géants du web (1/3)

Les **[géants du web](https://fr.wikipedia.org/wiki/G%C3%A9ants_du_Web)** naîtront sur cette période et feront rapidement face aux requêtes de **plusieurs millions d'utilisateurs** :

- Amazon (1994)
- Netflix (1997)
- Google (1998)
- Facebook (2004)
- ...

---

<!-- _class: columns -->

## Les géants du web (2/3)

Ils répondront par de nouvelles approches au niveau des traitements (ex : [MapReduce (2004)](https://fr.wikipedia.org/wiki/MapReduce)) et du stockage (ex : [stockage NoSQL](https://fr.wikipedia.org/wiki/NoSQL)) permettant la **scalabilité horizontale** :

<div class="col center">

![w:100%](../img/scalabilite-horizontale-verticale.drawio.png)

</div>

<div class="col">

Cette approche induira :

- L'utilisation d'un [reverse proxy assurant un rôle de répartiteur de charge](https://mborne.github.io/devops/reseau/flux/lb-rp/) au niveau des services web.
- La **multiplication des équipements et services à déployer, administrer et surveiller**.

</div>

---

## Les géants du web (3/3)

Ainsi, ces acteurs seront aussi des pionniers en matière de DevOps en répondant avec **une nouvelle approche dans la gestion des infrastructures**. 

Le rôle de [Site Reliability Engineer (SRE)](https://sre.google/books/) posé par Google en 2003 pour assurer un haut niveau de disponibilité des services en **collaboration étroite avec les développeurs** sera précurseur en matière de DevOps.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 03

# **L'agilité dans les développements**

---

## L'agilité dans les développements (1/2)

La démocratisation d'internet et des applications en réseau se traduira aussi par **la possibilité de livrer à moindre frais des évolutions et des correctifs**

<div class="center">

![h:300px](../img/livraison-avant-apres.drawio.png)

</div>

---

## L'agilité dans les développements (2/2)

La publication du **[manifeste agile](https://manifesteagile.fr/) en 2001** marquera un tournant dans les méthodes de développement qui exploitera pleinement la possibilité de livrer à moindre frais.

En effet, l'agilité inclura entre autre de :

- **Livrer rapidement et régulièrement** une nouvelle version de l'application.
- **Faire travailler ensemble** les personnes en charge du **métier ou des affaires** et les personnes en charge de la **réalisation** au quotidien tout au long du projet.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 04

# **La gestion des sources**

---

<!-- _class: dense -->

## La gestion des sources (1/2)

L'agilité des développements imposera d'**améliorer les outils et méthodes de gestion du code source des applications** pour faciliter la **collaboration** et mieux **gérer l'historique des évolutions et corrections**.

Nous nous souviendrons des heures sombres où l'utilisation d'un gestionnaire de code source n'était pas une pratique répandue :

<div class="center">

![La gestion traditionnelle d'un historique](../img/scm-avant-git.png)

La gestion de l'historique d'un projet d'étudiant <br /> (avant que l'utilisation d'un gestionnaire de code source soit enseignée à l'ENSG)

</div>

---

## La gestion des sources (2/2)

Nous soulignerons l'évolution des **gestionnaires de code source (*SCM*)** avec :

- La gestion d'**historique client/serveur** : CVS (1990), SVN (2000)
- La gestion d'**historique décentralisée** : **GIT** (2005)
- L'introduction du **concept de *pull-request*** avec GitHub (2008)

Nous tâcherons de mesurer l'apport du concept de **pull-request** en terme de **traçabilité** par rapport aux **processus de validation** traditionnels. Il motivera l'utilisation des SCM pour d'autres cas d'usage (gestion des infrastructures, gestion de la documentation,...)

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 05

# **L'automatisation des tests sur le code**

---

## L'automatisation des tests sur le code

Livrer rapidement et régulièrement sera **incompatible** avec le fait procéder à de longues **recettes manuelles** pour **éviter l'introduction de bug**.

L'agilité se déclinera donc en plusieurs méthodes de développement qui inciteront à **réduire le risque de régression** à l'aide de **tests unitaires et fonctionnels**.

Nous citerons par exemple la méthode **[Test-driven development (TDD)](https://en.wikipedia.org/wiki/Test-driven_development)** formalisée **en 2003** par Kent Beck où l'idée est de **commencer par écrire les tests unitaires**.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 06

# **L'intégration continue**

---

<!-- _class: columns -->

## L'intégration continue (1/2)

Les outils d'**intégration continue** tels [Hudson sorti en 2005](https://en.wikipedia.org/wiki/Hudson_%28software%29) (forké et renommé en [Jenkins](https://www.jenkins.io/)) gagneront naturellement en popularité. Ils seront utilisés entre autre pour :

<div class="col">

- **Centraliser l'exécution des tests** (et s'assurer qu'ils sont bien exécutés)
- Présenter pour tous les **rapports d'exécution des tests**
- **Produire des livrables** à déployer (archive zip/tar, paquet .deb pour debian, .rpm pour centos, installeur windows,...)

</div>

<div class="col center">

![h:270px](../img/jenkins-demo-pipeline.png)

[www.jenkins.io - Creating a Jenkinsfile](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/#creating-a-jenkinsfile)
</div>

---

<!-- _class: columns -->

## L'intégration continue (2/2)

Il sera très rapidement tentant d'**exécuter les tests avant d'accepter des demandes de modification du code (*pull request*)**.

<div class="col">

Des solutions d'**intégration continue** telles [GitHub actions](https://github.com/features/actions) et [GitLab-CI](https://docs.gitlab.com/ee/ci/) seront donc **intégrées aux gestionnaires de code source** quelques années plus tard. 

</div>

<div class="col center">

![h:270px](../img/github-actions-nodejs.png)

[mborne/node-extract - actions](https://github.com/mborne/node-extract/actions)

</div>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 07

# **La virtualisation**

---

## La virtualisation (1/3)

### La popularisation de la virtualisation

La [virtualisation](https://blog.stephane-robert.info/docs/virtualiser/introduction/) gagnera en popularité auprès des développeurs grâce à la sortie de logiciel gratuit tels [VirtualBox](https://www.virtualbox.org/) supportant les architectures x86 :

<div class="center">

![h:230px](../img/virtualbox-devenv.png)

Illustration de l'utilisation de VirtualBox pour construire un environnement de développement

</div>

---
## La virtualisation (2/3)

### Les différents types d'hyperviseurs

Pour la culture, nous soulignerons qu'il existe différents types d'hyperviseurs :

<div class="center">

![h:270px](../img/types-hyperviseurs.drawio.png)

Les différents type d'hyperviseurs.

</div>

---

<!-- _class: columns -->

## La virtualisation (3/3)

### La virtualisation des applications

A l'usage, nous mémoriserons que l'**utilisation de VM permet de faire abstraction sur l'infrastructure** :

<div class="col center">

![h:230px](../img/virtualisation-app.drawio.png)

Virtualisation des applications.
</div>

<div class="col">

Il sera possible d'héberger **plusieurs applications sur une même VM** mais nous constaterons que ceci implique un **partage des bibliothèques systèmes** posant des problèmes de compatibilité de version (python 2/3, PHP 5.6/7.4/8.1,...)

</div>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 08

# **La démocratisation du cloud**

---

<!-- _class: dense -->

## La démocratisation du cloud (1/3)

### Un coût d'entrée faible pour la scalabilité

En 2006, Amazon lancera deux services qui contribueront à populariser le concept d'informatique en nuage :

- [Amazon S3](https://en.wikipedia.org/wiki/Amazon_S3) pour le stockage de données.
- [Amazon Elastic Compute Cloud (EC2)](https://en.wikipedia.org/wiki/Amazon_Elastic_Compute_Cloud) pour l'exécution d'application.

Avec ces services :

- Disposer d'une infrastructure de stockage et de calcul capable de s'**adapter à la charge** n'est plus réservée à quelques grands groupes.
- La **facturation à la consommation** donne l'opportunité aux entreprises de taille modeste de **lancer un nouveau service qui ne sera pas victime de son succès**.

---

<!-- _class: dense -->

## La démocratisation du cloud (2/3)

### Une conception permettant l'automatisation

Au niveau d'AWS, Jeff BEZOS posera une règle d'architecture importante : **Toutes les communications entre les projets doivent passer par l'exposition et l'utilisation d'API en réseau** ( c.f. [The API Mandate: How a mythical memo from Jeff Bezos changed software forever](https://konghq.com/blog/api-mandate) ). Ceci jouera beaucoup dans :

- La capacité d'AWS à **accroître efficacement son offre de service** (couplage faible, interfaces clairement définies,...)
- La capacité des clients à **automatiser l'utilisation des ressources mises à disposition par AWS**.

> NB : Cette règle s'applique aux <u>communications entre les services</u> (ex : s'efforcer de construire toutes ses applications uniquement sur la base d'API REST/JSON développées par d'autres est assez limitant...)

---

<!-- _class: columns -->

## La démocratisation du cloud (3/3)

### La généralisation d'IaaS

Plus largement, le principe de mise à disposition d'une **API permettant de contrôler une infrastructure virtualisée** se généralisera par la suite sous le nom **IaaS (*Infrastructure as a Service*)** :

<div class="col center">

![Illustration principe IaaS h:230px](../img/virtualisation-app-iaas.drawio.png)

</div>

<div class="col">

- Les VM seront initialisées par l'hébergeur sur la base d'un catalogue offrant plusieurs OS.
- Les mises à jour et l'installation des applications seront ensuite à la charge du client.

</div>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 09

# **La diversification des offres cloud**

---

## La diversification des offres cloud

Les offres cloud se diversifieront assez naturellement avec une **prise en charge variables des différentes couches du système par les fournisseurs de service** :

<div class="center">

![h:270px](../img/iaas-paas-saas-redhat.png)

Source : <a href="https://www.redhat.com/fr/topics/cloud-computing/iaas-vs-paas-vs-saas">www.redhat.com - IaaS, PaaS, SaaS : quelles sont les différences ?</a>

</div>

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 10

# **Les limites de l'exploitation traditionnelle**

---

## Les limites de l'exploitation traditionnelle (1/7)

### Une séparation stricte des rôles

A ce stade, les possibilités d'automatisation des déploiements sont là mais les méthodes héritées de l'**exploitation traditionnelle** se traduisent généralement par un **processus sacralisant un cloisonnement strict des rôles entre les DEV et les OPS**.

Il en résulte des situations où l'infrastructure est virtualisée et dotée d'une API permettant d'automatiser la gestion des VM sans que les DEV aient connaissance de cette possibilité.

---

## Les limites de l'exploitation traditionnelle (2/7)

### Une communication centrée sur des documents

Nous trouverons par exemple le processus suivant pour déployer une application :

<div class="center">

![Processus d'exploitation traditionnelle h:300px](../img/processus-exploit-tradi.drawio.png)

</div>

---

## Les limites de l'exploitation traditionnelle (3/7)

### Une approche en apparence parfaite!

- Les **développeurs** sont **déchargés des problématiques d'exploitation**
- Seuls des **administrateurs systèmes configurent le système**

**C'est oublier la [loi de Murphy](https://fr.wikipedia.org/wiki/Loi_de_Murphy)!**

---

## Les limites de l'exploitation traditionnelle (4/7)

### Cette approche empêche de livrer rapidement!

La **mise en production initiale** de l'application prendra facilement **1 mois** pour diverses raisons :

- Problème de **compréhension des documents**
- Problème de **complétude des documents**
- Problème d'**actualité des documents**
- Problème de **disponibilité** des équipes

---

## Les limites de l'exploitation traditionnelle (5/7)

### Cette approche empêche de livrer rapidement!

Il en sera de même pour **chaque évolution induisant le moindre changement d'architecture** (ajout d'un paramètre, ajout d'un service support,...) ce qui laissera deux options :

- Conserver volontairement une **architecture non optimale**.
- **Regrouper de nombreuses transformations** dans une version majeure où la **livraison sera longue et risquée**.

---

## Les limites de l'exploitation traditionnelle (6/7)

### Une approche qui génère des problèmes en production!

Une **demande d'exploitation ou une procédure** pourra être **mal comprise** ou **mal traduite en opérations** sans que l'expertise de chacun soit mise à contribution :

- **Les OPS** ne participant pas à la conception de l'application **ne peuvent avoir un regard critique et une compréhension des demandes** (une mise à jour devient une montée en version, une action demandée en QUALIFICATION est appliquée en PRODUCTION,...)
- **Les DEV** ne participant pas à la conception de l'infrastructure **n'exploitent pas le système de manière optimale** (utilisation du mauvais système de stockage, absence de compression, saturation de la bande passante,...)

---

## Les limites de l'exploitation traditionnelle (7/7)

### Une approche amenant à chercher un coupable plutôt qu'une solution!

La frontière entre les rôles se traduit humainement par une tendance des équipes DEV et OPS à **chercher à limiter leur responsabilité en cas de problème** avant de chercher à **éviter l'apparition de problèmes** voire à **corriger rapidement un problème**.

Typiquement, avant de chercher une solution :

- Il faut **prouver côté DEV que le problème n'est pas au niveau du code** pour que les OPS commencent à analyser la supervision et les logs.
- Il faut **prouver côté OPS que le problème est lié au code ou à la conception** pour que les DEV revoient leur copie.

> Voir la BD [www.commitstrip.com - Comment savoir si votre entreprise est DevOps?](https://www.commitstrip.com/fr/2015/02/02/is-your-company-ready-for-devops/?) qui résume bien la situation.

---

<!-- _class: chapter -->
<!-- _paginate: hold -->
<!-- _footer: "" -->

###### 11

# **La naissance du terme DevOps**

---

## La naissance du terme DevOps (1/2)

Le terme DevOps naîtra d'une prise de conscience sur ces problématiques :

- En 2008, une conférence permettra la rencontre entre l'organisateur d'une rencontre sur le thème **« Infrastructure Agile »** et un chef de projet Patrick Debois faisant face au manque de  **cohésion entre les équipes de développement d'applications et les équipes d'exploitation**
- En 2009, Patrick Debois contractera **développements (DEV)** et **opérations (OPS)** dans un hashtag pour annoncer la première [DevOpsDays](https://devopsdays.org/): **DevOps est né**.

> [devopssec.fr - L'histoire du DevOps](https://devopssec.fr/article/histoire-du-devops) aborde cette genèse plus en détail.

---

## La naissance du terme DevOps (2/2)

DevOps dépasse à ce titre la simple problématique de l'automatisation des déploiement. DevOps est avant tout un constat :

- Pour pouvoir **livrer régulièrement et fréquemment des applications** et **s'adapter à la charge**, il faut de **l'agilité dans la gestion des infrastructures**.
- Pour introduire de l'**agilité dans les infrastructures**, il faut un **rapprochement entre les activités de développement (DEV) et d'exploitation (OPS)**.

Dans la partie [les principes de DevOps](../principes/index.md), nous allons tâcher de voir plus précisément comment procéder pour atteindre cette cible.

---

<!-- _class: end -->
<!-- _paginate: skip -->
<!-- _footer: "" -->

# **Merci**

[Sommaire du cours](../index.md#2) · [Annexes et références](https://mborne.github.io/devops/)
