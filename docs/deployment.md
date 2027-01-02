# Déploiement

Utiliser `docker-compose.yml` uniquement pour l’environnement local initial. Les images et configurations doivent être validées avec PostgreSQL, Redis, le stockage objet, l’API, le service IA et le frontend.

Avant une mise en production :

1. remplacer tous les secrets de démonstration ;
2. configurer HTTPS ;
3. valider les migrations ;
4. configurer les sauvegardes ;
5. exécuter les tests fonctionnels et de sécurité ;
6. obtenir une validation explicite du propriétaire ;
7. documenter la procédure de restauration.
