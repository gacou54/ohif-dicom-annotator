/**
 * Configuration of the public demo. It is appended to examples/lung-cancer-screening.js.
 */
/** Public, read-only DICOMweb endpoint used by the demo of OHIF. */
const DICOMWEB = 'https://d14fa38qiwhyfd.cloudfront.net/dicomweb';

window.config = {
  ...window.config,
  name: 'config/annotator-demo.js',
  routerBasename: null,
  extensions: [],
  modes: [],
  showStudyList: true,
  maxNumberOfWebWorkers: 3,
  showLoadingIndicator: true,
  showWarningMessageForCrossOrigin: false,
  showCPUFallbackMessage: true,
  strictZSpacingForVolumeViewport: true,
  defaultDataSourceName: 'ohif',
  dataSources: [
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: 'ohif',
      configuration: {
        friendlyName: 'Public OHIF demo server',
        name: 'aws',
        wadoUriRoot: DICOMWEB,
        qidoRoot: DICOMWEB,
        wadoRoot: DICOMWEB,
        qidoSupportsIncludeField: false,
        imageRendering: 'wadors',
        thumbnailRendering: 'wadors',
        enableStudyLazyLoad: true,
        supportsFuzzyMatching: false,
        supportsWildcard: true,
        staticWado: true,
        singlepart: 'bulkdata,video',
        bulkDataURI: { enabled: true, relativeResolution: 'studies', transform: url => url.replace('/pixeldata.mp4', '/rendered') },
        omitQuotationForMultipartRequest: true,
      },
    },
  ],
};

// Open the demo on a lung cancer screening CT (NLST) instead of the study list.
if (window.location.pathname === window.PUBLIC_URL) {
  window.history.replaceState(
    null,
    '',
    `${window.PUBLIC_URL}seg-workflow?StudyInstanceUIDs=1.2.840.113654.2.55.242841386983064378162007136685545369722`
  );
}
