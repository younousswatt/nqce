# Décisions à valider avant la mise en ligne

Liste des points **juridiques** et **techniques** qui nécessitent votre validation explicite. Aucune de ces cases n’est considérée comme déjà tranchée pour vous.

## Juridique / CDP (Sénégal)

1. **Déclaration / formalités CDP**  
   Confirmer si une déclaration (ou une autre formalité) auprès de la Commission de Protection des Données Personnelles est requise pour ce traitement, puis l’accomplir avant ou selon le calendrier de lancement.  
   Référence : loi n° 2008-12, art. 17 et suivants ; ressources [cdp.sn](https://cdp.sn).

2. **Transferts hors du Sénégal**  
   Choisir la région Supabase / Vercel et vérifier les obligations d’information (voire d’autorisation) liées aux transferts vers un pays tiers (loi n° 2008-12, art. 49 et s.).

3. **Durée de conservation**  
   Valider `DATA_RETENTION_MONTHS` (défaut proposé : 24 mois). Aucune purge automatique n’est codée : vous devez accepter de gérer les suppressions manuellement.

4. **Procédure de suppression**  
   Valider le processus manuel décrit (e-mail → identification → suppression Supabase → confirmation).

5. **Contenu sensible potentiel**  
   Les témoignages peuvent évoquer deuil, foi, relations, etc. Valider que vous assumez la réception de contenus potentiellement sensibles et la manière d’y répondre.

6. **Relecture avocat / conseil**  
   La politique de confidentialité est rédigée pour coller au fonctionnement réel du site et aux textes publics consultés ; ce n’est **pas** un avis juridique. Une relecture professionnelle est recommandée.

## Technique / produit

7. **Date d’ouverture réelle**  
   Renseigner `COLLECTION_OPENS_AT` (ne pas laisser la valeur d’exemple de développement).

8. **URL de production**  
   Définir `NEXT_PUBLIC_SITE_URL` avec l’URL `*.vercel.app` définitive (SEO, sitemap, Open Graph).

9. **Création projet Supabase + exécution de `supabase/schema.sql`**  
   Obligatoire avant toute contribution réelle.

10. **Activation éventuelle de Cloudflare Turnstile**  
    Recommandée si vous craignez le spam ; optionnelle (gratuit).

11. **Accès au dashboard Supabase**  
    Protéger votre compte (mot de passe fort, 2FA si disponible). C’est le seul accès de lecture des témoignages.

12. **Vérification finale des trois textes**  
    Les textes ont été alignés sur le manuscrit Word *Nous qui cherchons encore*. Si vous disposez d’une version PDF plus récente, refaire une comparaison page à page avant publication.

13. **Message de fin de collecte**  
    Valider le libellé affiché lorsque la collecte est fermée, et décider d’une éventuelle deuxième période plus tard (nouvelle date d’ouverture).

14. **Adresse de contact**  
    Confirmer que `wattyounouss6@gmail.com` est bien l’adresse opérationnelle pour les demandes droits / suppression.

## Ce qui n’a PAS été fait / affirmé

- Aucun déploiement réel sur votre compte Vercel depuis cet environnement.
- Aucune déclaration CDP déposée en votre nom.
- Aucune certification de conformité délivrée.
- Aucune suppression automatique des données à l’expiration.
- Aucun anonymat technique absolu promis.
