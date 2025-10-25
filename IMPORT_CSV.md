# Fonctionnalité d'Import de Questionnaires par CSV

## Description

Cette fonctionnalité permet aux administrateurs d'importer des questionnaires complets (avec questions et choix de réponses) à partir d'un fichier CSV.

## Accès à la fonctionnalité

1. Connectez-vous en tant qu'administrateur
2. Accédez à la page "Questionnaires" depuis le tableau de bord admin
3. Cliquez sur le bouton "Importer depuis CSV"

## Format du fichier CSV

Le fichier CSV doit contenir exactement 8 colonnes dans l'ordre suivant :

| Colonne | Description | Type | Obligatoire |
|---------|-------------|------|-------------|
| `questionnaire_titre` | Titre du questionnaire | Texte | Oui |
| `questionnaire_description` | Description du questionnaire | Texte | Non |
| `questionnaire_duree` | Durée en minutes | Nombre entier | Oui (défaut: 30) |
| `question_enonce` | Énoncé de la question | Texte | Oui |
| `question_type` | Type de question | single ou multiple | Oui (défaut: single) |
| `question_points` | Points attribués | Nombre décimal | Oui (défaut: 1) |
| `choix_libelle` | Libellé du choix de réponse | Texte | Oui |
| `choix_is_correct` | Le choix est-il correct? | 1 ou 0 | Oui |

### Règles importantes

1. **La première ligne doit contenir les en-têtes de colonnes** (comme indiqué ci-dessus)
2. **Chaque ligne représente un choix de réponse**
3. **Les questions avec plusieurs choix doivent avoir plusieurs lignes** avec le même `question_enonce`
4. **Les questionnaires avec plusieurs questions doivent avoir plusieurs lignes** avec le même `questionnaire_titre`
5. **Pour les questions à choix multiple** (`question_type` = multiple), plusieurs choix peuvent être marqués comme corrects
6. **Pour les questions à choix unique** (`question_type` = single), un seul choix doit être marqué comme correct

## Exemple de fichier CSV

Un fichier d'exemple est fourni : `exemple_questionnaire.csv`

```csv
questionnaire_titre,questionnaire_description,questionnaire_duree,question_enonce,question_type,question_points,choix_libelle,choix_is_correct
Quiz JavaScript,Test de connaissances JavaScript,30,Quel est le type de données de null en JavaScript?,single,1,Object,1
Quiz JavaScript,Test de connaissances JavaScript,30,Quel est le type de données de null en JavaScript?,single,1,Null,0
Quiz JavaScript,Test de connaissances JavaScript,30,Quel est le type de données de null en JavaScript?,single,1,Undefined,0
Quiz JavaScript,Test de connaissances JavaScript,30,Quels sont des types primitifs en JavaScript?,multiple,2,String,1
Quiz JavaScript,Test de connaissances JavaScript,30,Quels sont des types primitifs en JavaScript?,multiple,2,Number,1
Quiz JavaScript,Test de connaissances JavaScript,30,Quels sont des types primitifs en JavaScript?,multiple,2,Object,0
```

Cet exemple crée :
- **1 questionnaire** : "Quiz JavaScript" (30 minutes)
- **2 questions** :
  - Question 1 (single) : "Quel est le type de données de null ?" avec 3 choix
  - Question 2 (multiple) : "Quels sont des types primitifs ?" avec 3 choix

## Limitations

- **Taille maximale du fichier** : 5 MB
- **Format accepté** : .csv uniquement
- **Encodage recommandé** : UTF-8

## Messages d'erreur possibles

- "Aucun fichier n'a été uploadé" : Vous devez sélectionner un fichier CSV
- "Seuls les fichiers CSV sont acceptés" : Le fichier doit avoir l'extension .csv
- "Le fichier CSV est vide" : Le fichier ne contient aucune donnée
- "Erreur lors de l'import" : Vérifiez le format du CSV et les données

## Après l'import

Une fois l'import réussi, vous verrez un message de confirmation indiquant :
- Le nombre de questionnaires créés
- Le nombre de questions créées

Les questionnaires importés sont automatiquement activés (`is_active = true`) et peuvent être consultés dans la liste des questionnaires.

## Conseils

1. **Utilisez Excel, Google Sheets ou LibreOffice** pour créer votre fichier CSV
2. **Vérifiez bien les en-têtes de colonnes** (respect de la casse et des underscores)
3. **Testez avec le fichier d'exemple** avant de créer vos propres questionnaires
4. **Sauvegardez votre fichier en UTF-8** pour éviter les problèmes d'encodage avec les caractères accentués
