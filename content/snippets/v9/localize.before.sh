# One full build for every language
ng build --prod --i18n-locale=fr \
  --i18n-file=src/locale/messages.fr.xlf
ng build --prod --i18n-locale=de \
  --i18n-file=src/locale/messages.de.xlf
