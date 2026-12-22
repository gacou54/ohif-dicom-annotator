# Demo

https://gacou54.github.io/ohif-dicom-annotator/

The extension in OHIF 3.11.1, with the lung cancer screening questionnaire, on a public CT of the
NLST served by the demo server of OHIF. Nothing is uploaded: this branch only removes the
*Complete Segmentation* action. The DICOM SEG and SR are saved with *Complete and Download*.

## Build

From a checkout of OHIF `v3.11.1`, with this branch cloned in `custom/`:

1. Add `segmentation-workflow` and `seg-workflow` to `platform/app/pluginConfig.json` (see the main
   README), run `yarn install --frozen-lockfile`, then link both packages in `node_modules/`.
2. `cat custom/examples/lung-cancer-screening.js custom/demo/config.js > platform/app/public/config/annotator-demo.js`
3. `cd platform/app && APP_CONFIG=config/annotator-demo.js PUBLIC_URL=/ohif-dicom-annotator/ yarn build:viewer`
4. Publish `platform/app/dist` on the `gh-pages` branch, with `index.html` copied to `404.html`. The
   `ort` and `dicom-microscopy-viewer` folders are not used, and can be left out.
