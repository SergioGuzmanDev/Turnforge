# Turnforge

**Tira iniciativa**: orden de turnos y cronómetro para combates de rol de mesa. Mete jugadores y enemigos, tira 1d20 más el bono de cada uno y pasa turnos en orden, con un cronómetro que se reinicia en cada cambio.

- **Web:** https://sergioguzmandev.github.io/Turnforge/
- **Android:** [descargar el último APK](https://github.com/SergioGuzmanDev/turnforge/releases/latest/download/turnforge.apk)

## Cómo está hecho

- `docs/`: la app entera, en HTML, CSS y JavaScript sin dependencias. GitHub Pages la publica tal cual y funciona sin conexión.
- `android/`: la misma app empaquetada con [Capacitor](https://capacitorjs.com/).
- `.github/workflows/android.yml`: compila, firma y publica el APK con cada cambio en `main`.

## Reglas

Cada combatiente tira 1d20 más su bono. En empate va antes quien tenga mayor bono y, si sigue igual, se decide al azar.

## Desarrollo

Para la web basta con abrir `docs/index.html`. Para Android hacen falta Node 24, JDK 21 y el SDK de Android:

```sh
npm ci
npx cap sync android
cd android && ./gradlew assembleDebug
```

El workflow necesita el secreto `ANDROID_SIGNING`, con el formato `contraseña:keystore_en_base64`. Sin él compila, pero no publica.

## Privacidad

Sin cuentas, analítica ni servidores externos. La lista y el combate se guardan solo en el dispositivo.

## Licencias

Las fuentes Alegreya Sans y Grenze Gotisch usan la licencia SIL OFL 1.1 (ver `docs/fonts/`). El resto del código no tiene licencia de reutilización.
