"use strict";
(globalThis["webpackChunk"] = globalThis["webpackChunk"] || []).push([[226,8402],{

/***/ 27800:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   W: () => (/* binding */ useCharacteristicStore)
/* harmony export */ });
/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(78713);
/* harmony import */ var dcmjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5842);


const newTrackingUID = () => dcmjs__WEBPACK_IMPORTED_MODULE_1__/* ["default"].data */ .Ay.data.DicomMetaDictionary.uid();
const useCharacteristicStore = (0,zustand__WEBPACK_IMPORTED_MODULE_0__/* .create */ .vt)((set, get) => ({
  segmentations: [],
  setSegmentCharacteristics: (segmentationId, segmentId, characteristics) => set(state => {
    const segmentationIndex = state.segmentations.findIndex(s => s.segmentationId === segmentationId);
    if (segmentationIndex === -1) {
      return {
        segmentations: [...state.segmentations, {
          segmentationId,
          segments: [{
            segmentId,
            trackingUID: newTrackingUID(),
            characteristics
          }]
        }]
      };
    }
    const updatedSegmentations = [...state.segmentations];
    const segmentIndex = updatedSegmentations[segmentationIndex].segments.findIndex(s => s.segmentId === segmentId);
    if (segmentIndex === -1) {
      updatedSegmentations[segmentationIndex].segments.push({
        segmentId,
        trackingUID: newTrackingUID(),
        characteristics
      });
    } else {
      updatedSegmentations[segmentationIndex].segments[segmentIndex].characteristics = characteristics;
    }
    return {
      segmentations: updatedSegmentations
    };
  }),
  getSegmentCharacteristics: (segmentationId, segmentId) => {
    const segmentation = get().segmentations.find(s => s.segmentationId === segmentationId);
    if (segmentation) {
      const segment = segmentation.segments.find(s => s.segmentId === segmentId);
      if (segment) {
        return segment.characteristics;
      }
    }
    return undefined;
  },
  deleteSegmentCharacteristics: (segmentationId, segmentId) => set(state => {
    const updatedSegmentations = [...state.segmentations];
    const segmentationIndex = updatedSegmentations.findIndex(s => s.segmentationId === segmentationId);
    if (!updatedSegmentations[segmentationIndex]?.segments) {
      return {
        segmentations: updatedSegmentations
      };
    }
    const segments = updatedSegmentations[segmentationIndex].segments;
    updatedSegmentations[segmentationIndex].segments = segments.filter(segment => segment.segmentId !== segmentId);
    return {
      segmentations: updatedSegmentations
    };
  }),
  clear: () => set({
    segmentations: []
  })
}));

/***/ }),

/***/ 33633:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ segmentation_workflow_src)
});

// EXTERNAL MODULE: ../../../extensions/cornerstone/src/index.tsx + 184 modules
var src = __webpack_require__(20557);
;// ../../../custom/extensions/segmentation-workflow/package.json
const package_namespaceObject = /*#__PURE__*/JSON.parse('{"UU":"segmentation-workflow","rE":"1.0.0"}');
;// ../../../custom/extensions/segmentation-workflow/src/id.js

const id = package_namespaceObject.UU;
const version = package_namespaceObject.rE;

// EXTERNAL MODULE: ../../../extensions/default/src/index.ts + 139 modules
var default_src = __webpack_require__(11447);
// EXTERNAL MODULE: ../../../node_modules/react/index.js
var react = __webpack_require__(86326);
// EXTERNAL MODULE: ../../ui-next/src/index.ts + 7 modules
var ui_next_src = __webpack_require__(22717);
// EXTERNAL MODULE: ../../../node_modules/react-i18next/dist/es/index.js + 15 modules
var es = __webpack_require__(99993);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/contexts/SegmentationTableContext.tsx
var SegmentationTableContext = __webpack_require__(93202);
// EXTERNAL MODULE: ../../ui-next/src/components/HoverCard/HoverCard.tsx + 1 modules
var HoverCard = __webpack_require__(23018);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/SegmentStatistics.tsx
var SegmentStatistics = __webpack_require__(40708);
;// ../../../custom/extensions/segmentation-workflow/src/components/SegmentationTable/useDynamicMaxHeight.ts


/**
 * Calculates the maximum height for an element based on its position
 * relative to the bottom of the viewport.
 *
 * @param data The data that, when changed, should trigger a recalculation.
 * @param buffer Optional buffer space (in pixels) to leave below the element. Defaults to 20.
 * @param minHeight Optional minimum height (in pixels) for the element. Defaults to 100.
 * @returns An object containing:
 *  - `ref`: A RefObject to attach to the target DOM element.
 *  - `maxHeight`: The calculated maximum height string (e.g., "500px").
 */
function useDynamicMaxHeight(data, buffer = 20, minHeight = 100) {
  const ref = (0,react.useRef)(null);
  const [maxHeight, setMaxHeight] = (0,react.useState)('100vh'); // Start with full viewport height initially

  (0,react.useEffect)(() => {
    const calculateMaxHeight = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const availableHeight = window.innerHeight - rect.top - buffer;
        setMaxHeight(`${Math.max(minHeight, availableHeight)}px`);
      }
    };

    // Calculate initially
    // Use requestAnimationFrame to ensure layout is stable after initial render
    const rafId = requestAnimationFrame(calculateMaxHeight);

    // Recalculate on window resize
    window.addEventListener('resize', calculateMaxHeight);

    // Cleanup listener and requestAnimationFrame on component unmount
    return () => {
      window.removeEventListener('resize', calculateMaxHeight);
      cancelAnimationFrame(rafId);
    };
    // Dependencies: buffer, minHeight, and data.
  }, [data, buffer, minHeight]);
  return {
    ref,
    maxHeight
  };
}
;// ../../../custom/extensions/segmentation-workflow/src/components/DataRow/DataRow.tsx







/**
 * DataRow is a complex UI component that displays a selectable, interactive row with hierarchical data.
 * It's designed to show a numbered item with a title, optional color indicator, and expandable details.
 * The row supports various interactive features like visibility toggling, locking, and contextual actions.
 *
 * @component
 * @example
 * ```tsx
 * <DataRow
 *   number={1}
 *   title="My Item"
 *   details={{
 *     primary: ["Main detail", "  Sub detail"],
 *     secondary: []
 *   }}
 *   isVisible={true}
 *   isLocked={false}
 *   onToggleVisibility={() => {}}
 *   onToggleLocked={() => {}}
 *   onRename={() => {}}
 *   onDelete={() => {}}
 *   onColor={() => {}}
 * />
 * ```
 */

/**
 * Props for the DataRow component
 * @interface DataRowProps
 * @property {number} number - The display number/index of the row
 * @property {string} title - The main text label for the row
 * @property {boolean} disableEditing - When true, prevents rename and delete operations
 * @property {string} [colorHex] - Optional hex color code to display a color indicator
 * @property {Object} [details] - Optional hierarchical details to display below the row
 * @property {string[]} details.primary - Primary details shown immediately below the row
 * @property {string[]} details.secondary - Secondary details (currently unused)
 * @property {boolean} [isSelected] - Whether the row is currently selected
 * @property {() => void} [onSelect] - Callback when the row is clicked/selected
 * @property {boolean} isVisible - Controls the row's visibility state
 * @property {() => void} onToggleVisibility - Callback to toggle visibility
 * @property {boolean} isLocked - Controls the row's locked state
 * @property {() => void} onToggleLocked - Callback to toggle locked state
 * @property {() => void} onRename - Callback when rename is requested
 * @property {() => void} onDelete - Callback when delete is requested
 * @property {() => void} onColor - Callback when color change is requested
 */

const DataRow = ({
  number,
  title,
  colorHex,
  details,
  onSelect,
  isLocked,
  onToggleVisibility,
  onToggleLocked,
  onRename,
  onDelete,
  onColor,
  isSelected = false,
  isVisible = true,
  disableEditing = false,
  className
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = (0,react.useState)(false);
  const isTitleLong = title?.length > 25;
  const rowRef = (0,react.useRef)(null);

  // useEffect(() => {
  //   if (isSelected && rowRef.current) {
  //     setTimeout(() => {
  //       rowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  //     }, 200);
  //   }
  // }, [isSelected]);

  const handleAction = (action, e) => {
    e.stopPropagation();
    switch (action) {
      case 'Rename':
        onRename(e);
        break;
      case 'Lock':
        onToggleLocked(e);
        break;
      case 'Delete':
        onDelete(e);
        break;
      case 'Color':
        onColor(e);
        break;
    }
  };
  const decodeHTML = html => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };
  const renderDetailText = (text, indent = 0) => {
    const indentation = '  '.repeat(indent);
    if (text === '') {
      return /*#__PURE__*/react.createElement("div", {
        key: `empty-${indent}`,
        className: "h-2"
      });
    }
    const cleanText = decodeHTML(text);
    return /*#__PURE__*/react.createElement("div", {
      key: cleanText,
      className: "whitespace-pre-wrap"
    }, indentation, /*#__PURE__*/react.createElement("span", {
      className: "font-medium"
    }, cleanText));
  };
  const renderDetails = details => {
    const visibleLines = details.slice(0, 4);
    const hiddenLines = details.slice(4);
    return /*#__PURE__*/react.createElement(ui_next_src/* Tooltip */.m_M, null, /*#__PURE__*/react.createElement(ui_next_src/* TooltipTrigger */.k$k, {
      asChild: true
    }, /*#__PURE__*/react.createElement("div", {
      className: "cursor-help"
    }, /*#__PURE__*/react.createElement("div", {
      className: "flex flex-col space-y-1"
    }, visibleLines.map((line, lineIndex) => renderDetailText(line, line.startsWith('  ') ? 1 : 0))), hiddenLines.length > 0 && /*#__PURE__*/react.createElement("div", {
      className: "text-muted-foreground mt-1 flex items-center text-sm"
    }, /*#__PURE__*/react.createElement("span", null, "..."), /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Info, {
      className: "mr-1 h-5 w-5"
    })))), /*#__PURE__*/react.createElement(ui_next_src/* TooltipContent */.ZIw, {
      side: "right",
      align: "start",
      className: "max-w-md"
    }, /*#__PURE__*/react.createElement("div", {
      className: "text-secondary-foreground flex flex-col space-y-1 text-sm leading-normal"
    }, details.map((line, lineIndex) => renderDetailText(line, line.startsWith('  ') ? 1 : 0)))));
  };
  return /*#__PURE__*/react.createElement("div", {
    ref: rowRef,
    className: (0,ui_next_src.cn)('flex flex-col', !isVisible && 'opacity-60', className)
  }, /*#__PURE__*/react.createElement("div", {
    className: `flex items-center ${isSelected ? 'bg-popover' : 'bg-muted'} group relative cursor-pointer`,
    onClick: onSelect,
    "data-cy": "data-row"
  }, /*#__PURE__*/react.createElement("div", {
    className: "bg-primary/20 pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
  }), /*#__PURE__*/react.createElement("div", {
    className: `flex h-7 max-h-7 w-7 flex-shrink-0 items-center justify-center rounded-l border-r border-black text-base ${isSelected ? 'bg-highlight text-black' : 'bg-muted text-muted-foreground'} overflow-hidden`
  }, number), colorHex && /*#__PURE__*/react.createElement("div", {
    className: "flex h-7 w-5 items-center justify-center"
  }, /*#__PURE__*/react.createElement("span", {
    className: "ml-2 h-2 w-2 rounded-full",
    style: {
      backgroundColor: colorHex
    }
  })), /*#__PURE__*/react.createElement("div", {
    className: "ml-2 flex-1 overflow-hidden"
  }, isTitleLong ? /*#__PURE__*/react.createElement(ui_next_src/* Tooltip */.m_M, null, /*#__PURE__*/react.createElement(ui_next_src/* TooltipTrigger */.k$k, {
    asChild: true
  }, /*#__PURE__*/react.createElement("span", {
    className: `cursor-default text-base ${isSelected ? 'text-highlight' : 'text-muted-foreground'} [overflow:hidden] [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical]`
  }, title)), /*#__PURE__*/react.createElement(ui_next_src/* TooltipContent */.ZIw, {
    side: "top",
    align: "center"
  }, title)) : /*#__PURE__*/react.createElement("span", {
    className: `text-base ${isSelected ? 'text-highlight' : 'text-muted-foreground'} [overflow:hidden] [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical]`
  }, title)), /*#__PURE__*/react.createElement("div", {
    className: "relative ml-2 flex items-center space-x-1"
  }, /*#__PURE__*/react.createElement(ui_next_src/* Button */.$nd, {
    size: "icon",
    variant: "ghost",
    className: `h-6 w-6 transition-opacity ${isSelected || !isVisible ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`,
    "aria-label": isVisible ? 'Hide' : 'Show',
    onClick: e => {
      e.stopPropagation();
      onToggleVisibility(e);
    }
  }, isVisible ? /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Hide, {
    className: "h-6 w-6"
  }) : /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Show, {
    className: "h-6 w-6"
  })), isLocked && !disableEditing && /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Lock, {
    className: "text-muted-foreground h-6 w-6"
  }), disableEditing && /*#__PURE__*/react.createElement("div", {
    className: "h-6 w-6"
  }), !disableEditing && /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenu */.rId, {
    onOpenChange: open => setIsDropdownOpen(open)
  }, /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuTrigger */.tyb, {
    asChild: true
  }, /*#__PURE__*/react.createElement(ui_next_src/* Button */.$nd, {
    size: "icon",
    variant: "ghost",
    className: `h-6 w-6 transition-opacity ${isSelected || isDropdownOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`,
    "aria-label": "Actions",
    onClick: e => e.stopPropagation() // Prevent row selection on button click
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.More, {
    className: "h-6 w-6"
  }))), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuContent */.SQm, {
    align: "end"
    // this was causing issue for auto focus on input dialog
    ,
    onCloseAutoFocus: e => e.preventDefault()
  }, /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => handleAction('Rename', e)
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Rename, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, "Edit")), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => handleAction('Delete', e)
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Delete, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, "Delete")), onColor && /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => handleAction('Color', e)
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.ColorChange, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, "Change Color")), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => handleAction('Lock', e)
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Lock, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, isLocked ? 'Unlock' : 'Lock'))))))), details && (details.primary?.length > 0 || details.secondary?.length > 0) && /*#__PURE__*/react.createElement("div", {
    className: "ml-7 px-2 py-2"
  }, /*#__PURE__*/react.createElement("div", {
    className: "text-secondary-foreground flex items-center gap-1 text-base leading-normal"
  }, details.primary?.length > 0 && renderDetails(details.primary), details.secondary?.length > 0 && /*#__PURE__*/react.createElement("div", {
    className: "text-muted-foreground ml-auto text-sm"
  }, renderDetails(details.secondary)))));
};
/* harmony default export */ const DataRow_DataRow = ((/* unused pure expression or super */ null && (DataRow)));
;// ../../../custom/extensions/segmentation-workflow/src/components/DataRow/index.ts

;// ../../../custom/extensions/segmentation-workflow/src/components/SegmentationTable/SegmentationSegments.tsx







const SegmentationSegments = ({
  children = null
}) => {
  const {
    activeSegmentationId,
    disableEditing,
    onSegmentColorClick,
    onToggleSegmentVisibility,
    onToggleSegmentLock,
    onSegmentClick,
    onSegmentEdit,
    onSegmentDelete,
    data
  } = (0,ui_next_src/* useSegmentationTableContext */.dQ$)('SegmentationSegments');

  // Try to get segmentation data from expanded context first, then fall back to table context
  let segmentation;
  let representation;
  try {
    // Try to use the SegmentationExpanded context if available
    const segmentationInfo = (0,ui_next_src/* useSegmentationExpanded */.dPM)('SegmentationSegments');
    segmentation = segmentationInfo.segmentation;
    representation = segmentationInfo.representation;
  } catch (e) {
    // Not within SegmentationExpanded context, get from active segmentation
    const segmentationInfo = data.find(entry => entry.segmentation.segmentationId === activeSegmentationId);
    segmentation = segmentationInfo?.segmentation;
    representation = segmentationInfo?.representation;
  }
  const segments = Object.values(representation.segments);
  const isActiveSegmentation = segmentation.segmentationId === activeSegmentationId;
  const {
    ref: scrollableContainerRef,
    maxHeight
  } = useDynamicMaxHeight(segments);
  if (!representation || !segmentation) {
    return null;
  }
  return /*#__PURE__*/react.createElement(ui_next_src/* ScrollArea */.FKN, {
    className: `bg-bkg-low space-y-px`,
    showArrows: true
  }, /*#__PURE__*/react.createElement("div", {
    ref: scrollableContainerRef,
    style: {
      maxHeight: maxHeight
    }
  }, segments.map(segment => {
    if (!segment) {
      return null;
    }
    const {
      segmentIndex,
      color,
      visible
    } = segment;
    const segmentFromSegmentation = segmentation.segments[segmentIndex];
    if (!segmentFromSegmentation) {
      return null;
    }
    const {
      locked,
      active,
      label,
      displayText
    } = segmentFromSegmentation;
    const cssColor = `rgb(${color[0]},${color[1]},${color[2]})`;
    const hasStats = segmentFromSegmentation.cachedStats?.namedStats;
    const DataRowComponent = /*#__PURE__*/react.createElement(DataRow, {
      key: segmentIndex,
      number: segmentIndex,
      title: label
      // details={displayText}
      ,
      description: displayText,
      colorHex: cssColor,
      isSelected: active,
      isVisible: visible,
      isLocked: locked,
      disableEditing: disableEditing,
      className: !isActiveSegmentation ? 'opacity-80' : '',
      onColor: () => onSegmentColorClick(segmentation.segmentationId, segmentIndex),
      onToggleVisibility: () => onToggleSegmentVisibility(segmentation.segmentationId, segmentIndex, representation.type),
      onToggleLocked: () => onToggleSegmentLock(segmentation.segmentationId, segmentIndex),
      onSelect: () => onSegmentClick(segmentation.segmentationId, segmentIndex),
      onRename: () => onSegmentEdit(segmentation.segmentationId, segmentIndex),
      onDelete: () => onSegmentDelete(segmentation.segmentationId, segmentIndex)
    });
    return hasStats ? /*#__PURE__*/react.createElement(HoverCard/* HoverCard */.jc, {
      key: `hover-${segmentIndex}`,
      openDelay: 300
    }, /*#__PURE__*/react.createElement(HoverCard/* HoverCardTrigger */.d0, {
      asChild: true
    }, /*#__PURE__*/react.createElement("div", null, DataRowComponent)), /*#__PURE__*/react.createElement(HoverCard/* HoverCardContent */.Et, {
      side: "left",
      align: "start",
      className: "w-72 border"
    }, /*#__PURE__*/react.createElement("div", {
      className: "mb-4 flex items-center space-x-2"
    }, /*#__PURE__*/react.createElement("div", {
      className: "h-2.5 w-2.5 flex-shrink-0 rounded-full",
      style: {
        backgroundColor: cssColor
      }
    }), /*#__PURE__*/react.createElement("h3", {
      className: "text-muted-foreground break-words font-semibold"
    }, label)), /*#__PURE__*/react.createElement(SegmentStatistics/* SegmentStatistics */.r, {
      segment: {
        ...segmentFromSegmentation,
        segmentIndex
      },
      segmentationId: segmentation.segmentationId
    }, children))) : DataRowComponent;
  })));
};
SegmentationSegments.displayName = 'SegmentationTable.Segments';
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/SegmentationTableConfig.tsx
var SegmentationTableConfig = __webpack_require__(32730);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/AddSegmentRow.tsx
var AddSegmentRow = __webpack_require__(8626);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/AddSegmentationRow.tsx
var AddSegmentationRow = __webpack_require__(17949);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/SegmentationHeader.tsx
var SegmentationHeader = __webpack_require__(74689);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/SegmentationCollapsed.tsx
var SegmentationCollapsed = __webpack_require__(51535);
// EXTERNAL MODULE: ../../ui-next/src/components/SegmentationTable/SegmentationExpanded.tsx
var SegmentationExpanded = __webpack_require__(3481);
;// ../../../custom/extensions/segmentation-workflow/src/components/SegmentationTable/SegmentationTable.tsx












const SegmentationTableRoot = props => {
  const {
    t
  } = (0,es/* useTranslation */.Bd)('SegmentationTable');
  const {
    data = [],
    mode,
    title,
    disableEditing = false,
    disabled = false,
    children,
    showConfig: externalShowConfig,
    ...contextProps
  } = props;
  const [internalShowConfig, setInternalShowConfig] = (0,react.useState)(false);
  const showConfig = externalShowConfig !== undefined ? externalShowConfig : internalShowConfig;

  // Find the active segmentation info based on which representation is active
  const activeSegmentationInfo = data.find(info => info.representation?.active);

  // Get the active segmentation ID
  const activeSegmentationId = props.activeSegmentationId || activeSegmentationInfo?.segmentation?.segmentationId;
  const activeRepresentation = props.activeRepresentation || activeSegmentationInfo?.representation;
  const activeSegmentation = props.activeSegmentation || activeSegmentationInfo?.segmentation;

  // Extract style properties or use defaults
  const {
    fillAlpha = props.fillAlpha || 0.5,
    fillAlphaInactive = props.fillAlphaInactive || 0.2,
    outlineWidth = props.outlineWidth || 1,
    renderFill = props.renderFill !== undefined ? props.renderFill : true,
    renderOutline = props.renderOutline !== undefined ? props.renderOutline : true
  } = activeRepresentation?.styles ?? {};

  // Check if SegmentationTableConfig is present in children
  const hasConfigComponent = react.Children.toArray(children).some(child => /*#__PURE__*/(0,react.isValidElement)(child) && child.type === SegmentationTableConfig/* SegmentationTableConfig */.X);

  // Process children to conditionally render the config component based on showConfig
  const processedChildren = react.Children.map(children, child => {
    if (/*#__PURE__*/(0,react.isValidElement)(child) && child.type === SegmentationTableConfig/* SegmentationTableConfig */.X) {
      // Only render the Config component if showConfig is true
      return showConfig ? child : null;
    }
    return child;
  });
  const toggleShowConfig = () => {
    if (props.setShowConfig) {
      props.setShowConfig(!showConfig);
    } else {
      setInternalShowConfig(!internalShowConfig);
    }
  };
  return /*#__PURE__*/react.createElement(SegmentationTableContext/* SegmentationTableProvider */.g, {
    value: {
      data,
      mode,
      showConfig,
      disabled,
      disableEditing,
      fillAlpha,
      fillAlphaInactive,
      outlineWidth,
      renderFill,
      renderOutline,
      activeSegmentationId,
      activeSegmentation,
      activeRepresentation,
      ...contextProps,
      setShowConfig: toggleShowConfig
    }
  }, /*#__PURE__*/react.createElement(ui_next_src/* PanelSection */.aUM, {
    defaultOpen: true
  }, /*#__PURE__*/react.createElement(ui_next_src/* PanelSection */.aUM.Header, {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/react.createElement("span", null, t(title)), hasConfigComponent && /*#__PURE__*/react.createElement("div", {
    className: "ml-auto mr-2"
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Settings, {
    className: "text-primary h-4 w-4",
    onClick: e => {
      e.stopPropagation();
      toggleShowConfig();
    }
  }))), /*#__PURE__*/react.createElement(ui_next_src/* PanelSection */.aUM.Content, null, processedChildren)));
};
const SegmentationTable = Object.assign(SegmentationTableRoot, {
  Segments: SegmentationSegments,
  Config: SegmentationTableConfig/* SegmentationTableConfig */.X,
  AddSegmentRow: AddSegmentRow/* AddSegmentRow */.h,
  AddSegmentationRow: AddSegmentationRow/* AddSegmentationRow */.W,
  Collapsed: SegmentationCollapsed/* SegmentationCollapsed */.u,
  Expanded: SegmentationExpanded/* SegmentationExpanded */.w,
  SegmentStatistics: SegmentStatistics/* SegmentStatistics */.r,
  Header: SegmentationHeader/* SegmentationHeader */.w
});

// EXTERNAL MODULE: ../../../custom/extensions/segmentation-workflow/src/components/SegmentationTable/characteristicStore.ts
var SegmentationTable_characteristicStore = __webpack_require__(27800);
;// ../../../custom/extensions/segmentation-workflow/src/components/SegmentationTable/index.ts



// EXTERNAL MODULE: ../../../node_modules/@cornerstonejs/core/dist/esm/index.js + 1 modules
var esm = __webpack_require__(15327);
// EXTERNAL MODULE: ../../core/src/index.ts + 68 modules
var core_src = __webpack_require__(15871);
// EXTERNAL MODULE: ../../../node_modules/react-dom/index.js
var react_dom = __webpack_require__(35623);
;// ../../../custom/extensions/segmentation-workflow/src/components/LoadingIndicator.tsx





function getActiveViewportImageIds(servicesManager) {
  const {
    viewportGridService,
    displaySetService
  } = servicesManager.services;
  const activeViewportId = viewportGridService.getState().activeViewportId;
  const imageIds = new Set();
  if (!activeViewportId) {
    return imageIds;
  }
  const displaySetUIDs = viewportGridService.getDisplaySetsUIDsForViewport(activeViewportId) ?? [];
  displaySetUIDs.forEach(displaySetUID => {
    const displaySet = displaySetService.getDisplaySetByUID(displaySetUID);
    (displaySet?.imageIds ?? []).forEach(imageId => imageIds.add(imageId));
  });
  return imageIds;
}
function getActiveViewportRect(servicesManager) {
  const {
    viewportGridService,
    cornerstoneViewportService
  } = servicesManager.services;
  const activeViewportId = viewportGridService.getState().activeViewportId;
  if (!activeViewportId) {
    return null;
  }
  const viewport = cornerstoneViewportService.getCornerstoneViewport(activeViewportId);
  const element = viewport?.element;
  if (!element) {
    return null;
  }
  const {
    top,
    left,
    width,
    height
  } = element.getBoundingClientRect();
  return {
    top,
    left,
    width,
    height
  };
}
function LoadingIndicator() {
  const {
    servicesManager
  } = (0,core_src/* useSystem */.Jg)();
  const [rect, setRect] = (0,react.useState)(null);
  const [loadedCount, setLoadedCount] = (0,react.useState)(0);
  const [totalFrames, setTotalFrames] = (0,react.useState)(0);
  const imageIdsRef = (0,react.useRef)(new Set());
  // Kept when the layout changes: an image is loaded, and announced, only once.
  const loadedRef = (0,react.useRef)(new Set());
  const countLoaded = () => [...imageIdsRef.current].filter(imageId => loadedRef.current.has(imageId)).length;
  const initialize = (0,react.useCallback)(() => {
    const imageIds = getActiveViewportImageIds(servicesManager);
    imageIdsRef.current = imageIds;
    imageIds.forEach(imageId => {
      if (esm.cache.isLoaded(imageId)) {
        loadedRef.current.add(imageId);
      }
    });
    setTotalFrames(imageIds.size);
    setLoadedCount(countLoaded());
    setRect(getActiveViewportRect(servicesManager));
  }, [servicesManager]);
  (0,react.useEffect)(() => {
    const {
      viewportGridService
    } = servicesManager.services;
    initialize();
    const subscriptions = [viewportGridService.EVENTS.ACTIVE_VIEWPORT_ID_CHANGED, viewportGridService.EVENTS.VIEWPORTS_READY, viewportGridService.EVENTS.GRID_STATE_CHANGED].map(event => viewportGridService.subscribe(event, initialize));
    return () => {
      subscriptions.forEach(({
        unsubscribe
      }) => unsubscribe());
    };
  }, [servicesManager, initialize]);
  (0,react.useEffect)(() => {
    const handleImageLoaded = evt => {
      loadedRef.current.add(evt.detail.image.imageId);
      setLoadedCount(countLoaded());
    };
    esm.eventTarget.addEventListener(esm.Enums.Events.IMAGE_LOADED, handleImageLoaded);
    return () => {
      esm.eventTarget.removeEventListener(esm.Enums.Events.IMAGE_LOADED, handleImageLoaded);
    };
  }, []);
  (0,react.useEffect)(() => {
    const handleResize = () => setRect(getActiveViewportRect(servicesManager));
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [servicesManager]);
  if (!rect || totalFrames === 0) {
    return null;
  }
  if (loadedCount >= totalFrames) {
    return null;
  }
  const percent = Math.min(100, Math.round(loadedCount / totalFrames * 100));
  const overlay = /*#__PURE__*/react.createElement("div", {
    style: {
      position: 'fixed',
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      zIndex: 50,
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem'
    }
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.LoadingOHIFMark, {
    className: "h-12 w-12 text-white"
  }), /*#__PURE__*/react.createElement("div", {
    style: {
      width: '12rem'
    }
  }, /*#__PURE__*/react.createElement(ui_next_src/* ProgressLoadingBar */.dDv, {
    progress: percent
  })), /*#__PURE__*/react.createElement("span", {
    className: "text-sm text-white"
  }, "Loading ", loadedCount, " / ", totalFrames, " frames"));
  return /*#__PURE__*/react_dom.createPortal(overlay, document.body);
}
/* harmony default export */ const components_LoadingIndicator = (LoadingIndicator);
;// ../../../custom/extensions/segmentation-workflow/src/components/CharacteristicsDialog.tsx



// In this, a combination of the question key (ConceptNameCodeSequence "{schemeDesignator}-{value}")
// and the selected answer (Characteristic "{schemeDesignator}-{value}")

function CharacteristicsDialog({
  title = 'Edit the segmentation characteristics',
  characteristicOptionsList = [],
  hide,
  onSelect,
  onCancel,
  initialValues,
  initialComment
}) {
  const [selectedValues, setSelectedValues] = (0,react.useState)(initialValues);
  const [comment, setComment] = (0,react.useState)(initialComment || '');
  const handleValueChange = (0,react.useCallback)((characteristicKey, value) => {
    setSelectedValues(prev => ({
      ...prev,
      [characteristicKey]: value
    }));
  }, []);
  const handleSelect = (0,react.useCallback)(() => {
    // Create array of selected characteristics
    const characteristics = characteristicOptionsList.map(characteristicOptions => {
      const {
        ConceptNameCodeSequence
      } = characteristicOptions;
      const key = `${ConceptNameCodeSequence.schemeDesignator}-${ConceptNameCodeSequence.value}`;
      const selectedValue = selectedValues[key];
      const selectedOption = characteristicOptions.choices.find(opt => `${opt.schemeDesignator}-${opt.value}` === selectedValue);
      if (!selectedOption) {
        return undefined;
      }
      return {
        ConceptNameCodeSequence: characteristicOptions.ConceptNameCodeSequence,
        isSegmentationLabel: characteristicOptions.isSegmentationLabel,
        characteristic: selectedOption
      }; // Explicitly cast to resolve TS error
    }).filter(char => char !== undefined);

    // Add comment here
    if (comment) {
      characteristics.push({
        ConceptNameCodeSequence: {
          value: '121106',
          schemeDesignator: 'DCM',
          meaning: 'Comment'
        },
        characteristic: comment
      });
    }
    onSelect(characteristics);
    hide();
  }, [selectedValues, hide, onSelect, characteristicOptionsList, comment]);
  const handleCancel = (0,react.useCallback)(() => {
    onCancel();
    hide();
  }, [onCancel, hide]);

  // Helper to determine if a characteristic option should be displayed
  const shouldDisplayCharacteristic = (0,react.useCallback)(characteristicOption => {
    const {
      dependsOn
    } = characteristicOption;
    if (!dependsOn || dependsOn.length === 0) {
      return true; // No dependencies, always display
    }

    // Check if any of the dependencies are met
    return dependsOn.some(([dependentKey, dependentValue]) => {
      // dependentKey format: ConceptNameCodeSequence "{schemeDesignator}-{value}"
      // selectedValue format: Characteristic "{schemeDesignator}-{value}"
      return selectedValues[dependentKey] === dependentValue;
    });
  }, [selectedValues]);

  // to set defaults for newly visible fields and clear hidden ones.
  react.useEffect(() => {
    const newSelectedValues = {
      ...selectedValues
    };
    let changed = false;
    characteristicOptionsList.forEach(characteristicOptions => {
      const {
        ConceptNameCodeSequence
      } = characteristicOptions;
      const key = `${ConceptNameCodeSequence.schemeDesignator}-${ConceptNameCodeSequence.value}`;
      const isDisplayed = shouldDisplayCharacteristic(characteristicOptions);
      const isSelected = newSelectedValues[key] !== undefined;
      if (isDisplayed && !isSelected && characteristicOptions.choices.length > 0) {
        // If it should be displayed, but no value is selected, set a default.
        const {
          schemeDesignator,
          value
        } = characteristicOptions.choices[0];
        newSelectedValues[key] = `${schemeDesignator}-${value}`;
        changed = true;
      } else if (!isDisplayed && isSelected) {
        // If it should not be displayed, but has a value, clear it.
        delete newSelectedValues[key];
        changed = true;
      }
    });
    if (changed) {
      setSelectedValues(newSelectedValues);
    }
  }, [selectedValues, characteristicOptionsList, shouldDisplayCharacteristic]);
  return /*#__PURE__*/react.createElement("div", {
    className: "text-foreground flex max-h-[80vh] min-w-[400px] max-w-md flex-col"
  }, /*#__PURE__*/react.createElement("div", {
    className: "min-h-0 flex-1 overflow-y-auto"
  }, /*#__PURE__*/react.createElement("div", {
    className: "flex flex-col gap-4 pr-4"
  }, characteristicOptionsList.map(characteristicOptions => {
    const {
      ConceptNameCodeSequence
    } = characteristicOptions;
    const key = `${ConceptNameCodeSequence.schemeDesignator}-${ConceptNameCodeSequence.value}`;
    if (!shouldDisplayCharacteristic(characteristicOptions)) {
      return null; // Don't render if dependencies are not met
    }
    return /*#__PURE__*/react.createElement("div", {
      key: key,
      className: "flex flex-col gap-2"
    }, /*#__PURE__*/react.createElement("div", {
      className: "text-sm"
    }, ConceptNameCodeSequence.meaning), /*#__PURE__*/react.createElement(ui_next_src/* Select */.l6P, {
      value: selectedValues[key],
      onValueChange: value => handleValueChange(key, value)
    }, /*#__PURE__*/react.createElement(ui_next_src/* SelectTrigger */.bqE, null, /*#__PURE__*/react.createElement(ui_next_src/* SelectValue */.yvm, {
      placeholder: `Select ${ConceptNameCodeSequence.meaning.toLowerCase()}`
    })), /*#__PURE__*/react.createElement(ui_next_src/* SelectContent */.gCo, {
      className: "max-h-[200px] overflow-y-auto"
    }, characteristicOptions.choices.map(option => {
      const {
        schemeDesignator,
        value,
        meaning
      } = option;
      const itemValue = `${schemeDesignator}-${value}`;
      return /*#__PURE__*/react.createElement(ui_next_src/* SelectItem */.ebT, {
        key: itemValue,
        value: itemValue
      }, meaning);
    }))));
  }), /*#__PURE__*/react.createElement("div", {
    className: "flex flex-col gap-2"
  }, /*#__PURE__*/react.createElement("div", {
    className: "text-sm"
  }, "Comment"), /*#__PURE__*/react.createElement(ui_next_src/* Input */.pde, {
    type: "text",
    placeholder: "[Optional]",
    value: comment,
    onChange: e => setComment(e.target.value)
  })))), /*#__PURE__*/react.createElement("div", {
    className: "mt-4 flex flex-shrink-0 justify-end gap-2"
  }, /*#__PURE__*/react.createElement(ui_next_src/* InputDialog */.fa0, null, /*#__PURE__*/react.createElement(ui_next_src/* InputDialog */.fa0.Actions, null, /*#__PURE__*/react.createElement(ui_next_src/* InputDialog */.fa0.ActionsSecondary, {
    onClick: handleCancel
  }, "Cancel"), /*#__PURE__*/react.createElement(ui_next_src/* InputDialog */.fa0.ActionsPrimary, {
    onClick: handleSelect
  }, "Save")))));
}
;// ../../../custom/extensions/segmentation-workflow/src/utils/characteristicsDialog.tsx


/**
 * Shows a dialog for selecting multiple characteristics
 * @param uiDialogService - Service for showing UI dialogs
 * @param characteristics - Array of characteristics to display in the dialog
 * @param title - Title text to show in dialog header
 * @returns The selected values as SelectedCharacteristics array
 */
async function characteristicsDialog({
  uiDialogService,
  characteristicOptionsList,
  title = 'Edit segment characteristics',
  initialValues,
  initialComment,
  position
}) {
  const dialogId = 'dialog-characteristics';
  return await new Promise((resolve, reject) => {
    uiDialogService.show({
      id: dialogId,
      content: CharacteristicsDialog,
      title: title,
      shouldCloseOnEsc: true,
      defaultPosition: position,
      contentProps: {
        characteristicOptionsList,
        title,
        initialValues,
        initialComment,
        onSelect: value => {
          resolve(value);
        },
        onCancel: () => {
          reject(new Error('Selection cancelled'));
        }
      }
    });
  });
}
;// ../../../custom/extensions/segmentation-workflow/src/services/segment.ts


function editSegment(segmentationId, segmentIndex, servicesManager, position) {
  const {
    segmentationService,
    uiDialogService
  } = servicesManager.services;
  const segmentation = segmentationService.getSegmentation(segmentationId);
  if (!segmentation) {
    return;
  }
  const characteristicOptionsList = window.config['characteristicOptionsList'];
  validateCharacteristicOptionsList(characteristicOptionsList);
  const {
    getSegmentCharacteristics
  } = SegmentationTable_characteristicStore/* useCharacteristicStore */.W.getState();
  const segmentId = String(segmentIndex);
  const existingCharacteristics = getSegmentCharacteristics(segmentationId, segmentId);
  const initialValues = {};
  let initialComment = '';
  if (existingCharacteristics) {
    existingCharacteristics.forEach(char => {
      const {
        ConceptNameCodeSequence,
        characteristic
      } = char;
      if (typeof characteristic === 'string') {
        initialComment = characteristic;
      } else {
        const key = `${ConceptNameCodeSequence.schemeDesignator}-${ConceptNameCodeSequence.value}`;
        initialValues[key] = `${characteristic.schemeDesignator}-${characteristic.value}`;
      }
    });
  }
  characteristicsDialog({
    uiDialogService,
    characteristicOptionsList,
    title: 'Edit Segmentation Characteristics',
    initialValues,
    initialComment,
    position
  }).then(selectedCharacteristics => {
    const labelCharacteristic = selectedCharacteristics.find(c => c.isSegmentationLabel);
    if (labelCharacteristic) {
      // Apply the suggested label for segment
      segmentationService.setSegmentLabel(segmentationId, segmentIndex, labelCharacteristic.characteristic.meaning);

      // Apply the suggested color for a segment if they exists
      const {
        rgbValues,
        rbgValues
      } = labelCharacteristic.characteristic;
      const rgbColors = rgbValues ?? rbgValues;
      if (rgbColors) {
        const {
          viewportGridService
        } = servicesManager.services;
        const viewportId = viewportGridService.getState().activeViewportId;
        const color = [rgbColors[0], rgbColors[1], rgbColors[2], 0.7 * 255.0];
        segmentationService.setSegmentColor(viewportId, segmentationId, segmentIndex, color);
      }
    }

    // Update the segment characteristics
    const {
      setSegmentCharacteristics
    } = SegmentationTable_characteristicStore/* useCharacteristicStore */.W.getState();
    const segmentId = String(segmentIndex);
    setSegmentCharacteristics(segmentationId, segmentId, selectedCharacteristics);
  }).catch(error => {
    console.log('Characteristics selection cancelled:', error);
  });
}
function validateCharacteristicOptionsList(characteristicOptionsList) {
  // Validate that all options have at least one choice
  characteristicOptionsList.forEach(option => {
    if (option.choices.length === 0) {
      throw new Error(`Option "${option.ConceptNameCodeSequence.meaning}" has no choices`);
    }
  });

  // Validate that every concept can be written to a DICOM code sequence
  characteristicOptionsList.flatMap(({
    ConceptNameCodeSequence,
    choices
  }) => [ConceptNameCodeSequence, ...choices, ...choices.flatMap(c => [c.segmentedPropertyCategory, c.segmentedPropertyType])]).filter(Boolean).forEach(({
    value,
    schemeDesignator,
    meaning
  }) => {
    // Maximum lengths of the SH and LO value representations
    if (value.length > 16 || schemeDesignator.length > 16 || meaning.length > 64) {
      throw new Error(`Concept "${schemeDesignator}-${value}" (${meaning}) exceeds the DICOM limits: 16 characters for the value and the scheme designator, 64 for the meaning.`);
    }
  });

  // Validate that there is at least one option with isSegmentationLabel set to true
  const segmentationLabelOption = characteristicOptionsList.find(option => option.isSegmentationLabel === true);
  if (!segmentationLabelOption) {
    throw new Error('No option with isSegmentationLabel set to true found. This is needed to set the segmentation label.');
  }
}
// EXTERNAL MODULE: ../../../node_modules/@cornerstonejs/adapters/dist/esm/index.js + 69 modules
var dist_esm = __webpack_require__(53434);
// EXTERNAL MODULE: ../../../node_modules/@cornerstonejs/tools/dist/esm/index.js
var tools_dist_esm = __webpack_require__(4667);
// EXTERNAL MODULE: ../../../node_modules/dcmjs/build/dcmjs.es.js
var dcmjs_es = __webpack_require__(5842);
;// ../../../custom/extensions/segmentation-workflow/src/services/dicom/slicePositions.ts


/**
 * Keeps the frames of the DICOM SEG at the position of the slices they were drawn on.
 *
 * dcmjs sorts the source images by decreasing position along the scan axis, then gives the
 * position of the n-th sorted image to the n-th slice of the labelmap. OHIF orders most series the
 * same way, but falls back to the instance number when the slices are not evenly spaced. The masks
 * are then mirrored along the scan axis if the instance numbers follow the opposite direction. The
 * slices are therefore sorted here, as dcmjs does, before the SEG is generated.
 */

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function getPlane({
  referencedImageId
}) {
  const {
    imagePositionPatient,
    imageOrientationPatient
  } = esm.metaData.get('imagePlaneModule', referencedImageId) ?? {};
  if (!imagePositionPatient || !imageOrientationPatient) {
    throw new Error('The position of the source images is unknown.');
  }
  return {
    position: Array.from(imagePositionPatient),
    orientation: Array.from(imageOrientationPatient)
  };
}
function sortByPosition(images) {
  const {
    orientation
  } = getPlane(images[0]);
  const scanAxis = cross(orientation.slice(0, 3), orientation.slice(3, 6));
  return images.map(image => ({
    image,
    distance: dot(getPlane(image).position, scanAxis)
  })).sort((a, b) => b.distance - a.distance).map(({
    image
  }) => image);
}

/**
 * Checks that each frame of the generated SEG has the position of the slice it was drawn on.
 * Throws otherwise, in which case nothing must be exported.
 */
function assertFramePositionsMatch(segDataset, labelmaps2D, images) {
  const first = value => [value].flat()[0];
  const slicesDrawn = new Map();
  labelmaps2D.forEach(({
    segmentsOnLabelmap
  }, slice) => segmentsOnLabelmap.forEach(segmentNumber => slicesDrawn.set(segmentNumber, [...(slicesDrawn.get(segmentNumber) ?? []), slice])));

  // The frames of a segment are written in the order of the slices.
  segDataset.PerFrameFunctionalGroupsSequence.forEach(frame => {
    const segmentNumber = Number(first(frame.SegmentIdentificationSequence).ReferencedSegmentNumber);
    const slice = slicesDrawn.get(segmentNumber)?.shift();
    const written = first(frame.PlanePositionSequence).ImagePositionPatient.map(Number);
    const expected = slice === undefined ? undefined : getPlane(images[slice]).position;
    if (!expected || expected.some((value, axis) => Math.abs(value - written[axis]) > 0.01)) {
      throw new Error(`A frame of segment ${segmentNumber} is at position [${written}] instead of [${expected}].`);
    }
  });
  if ([...slicesDrawn.values()].some(slices => slices.length > 0)) {
    throw new Error('Slices are missing from the DICOM SEG.');
  }
}
;// ../../../custom/extensions/segmentation-workflow/src/services/dicom/segmentReferences.ts
/**
 * Links each characterized segment to the SegmentNumber it carries in the DICOM SEG.
 *
 * OHIF identifies a segment by its segmentIndex, which may have gaps (e.g. 1 and 3 once segment 2
 * is deleted), whereas DICOM requires SegmentNumber to start at 1 and increase by 1. dcmjs closes
 * the gaps when it writes the SEG (https://github.com/dcmjs-org/dcmjs/issues/339), but the frames
 * written by recent versions of the Cornerstone3D adapter keep the original segmentIndex. The
 * segments are therefore numbered here, before the SEG is generated, and this numbering is the only
 * one used by the SEG and the SR.
 */

function getFinding(segment) {
  const finding = segment.characteristics.find(c => c.isSegmentationLabel)?.characteristic;
  return finding && typeof finding !== 'string' ? finding : undefined;
}

/**
 * Lists the reasons why a segmentation can not be exported, as messages for the annotator.
 * An empty segment that was never characterized is ignored: it is written to neither object.
 */
function findExportProblems(viewerSegments, segmentIndicesWithVoxels, characterizedSegments) {
  const withVoxels = new Set(segmentIndicesWithVoxels);
  const characterized = new Map(characterizedSegments.map(s => [Number(s.segmentId), s]));
  const known = new Set(viewerSegments.map(s => s.segmentIndex));
  const problems = [];
  if (withVoxels.size === 0) {
    problems.push('The segmentation is empty.');
  }
  viewerSegments.forEach(({
    segmentIndex,
    label
  }) => {
    const segment = characterized.get(segmentIndex);
    const isCharacterized = segment !== undefined && getFinding(segment) !== undefined;
    if (withVoxels.has(segmentIndex) && !isCharacterized) {
      problems.push(`Segment ${segmentIndex} (${label}) is not characterized.`);
    } else if (!withVoxels.has(segmentIndex) && isCharacterized) {
      problems.push(`Segment ${segmentIndex} (${label}) is characterized but was not drawn.`);
    }
  });
  [...withVoxels].filter(segmentIndex => !known.has(segmentIndex)).forEach(segmentIndex => problems.push(`Segment ${segmentIndex} is drawn but not listed.`));
  return problems;
}

/**
 * Numbers the segments that contain voxels from 1, by ascending segmentIndex.
 */
function numberSegments(segmentIndicesWithVoxels, characterizedSegments) {
  return [...segmentIndicesWithVoxels].sort((a, b) => a - b).map((segmentIndex, position) => {
    const {
      trackingUID,
      characteristics
    } = characterizedSegments.find(s => Number(s.segmentId) === segmentIndex);
    const segmentNumber = position + 1;
    const label = getFinding({
      characteristics
    }).meaning;
    return {
      segmentIndex,
      segmentNumber,
      trackingID: `${label} ${segmentNumber}`,
      trackingUID,
      characteristics
    };
  });
}

/**
 * Checks that the generated SEG holds the expected segments, under the expected numbers and labels,
 * and that its frames refer to them. Throws otherwise, in which case nothing must be exported.
 */
function assertSegmentsMatch(segDataset, exportedSegments) {
  const written = segDataset.SegmentSequence.map(s => `${Number(s.SegmentNumber)}: ${s.SegmentLabel}`);
  const expected = exportedSegments.map(s => `${s.segmentNumber}: ${getFinding(s).meaning}`);
  if (written.join() !== expected.join()) {
    throw new Error(`The DICOM SEG holds segments [${written}] instead of [${expected}].`);
  }
  const inFrames = new Set(segDataset.PerFrameFunctionalGroupsSequence.map(({
    SegmentIdentificationSequence
  }) => Number([SegmentIdentificationSequence].flat()[0].ReferencedSegmentNumber)));
  if (inFrames.size !== exportedSegments.length || exportedSegments.some(({
    segmentNumber
  }) => !inFrames.has(segmentNumber))) {
    throw new Error(`The frames of the DICOM SEG refer to segments [${[...inFrames]}].`);
  }
}
;// ../../../custom/extensions/segmentation-workflow/src/services/dicom/seg.ts






const {
  generateSegmentation
} = dist_esm/* adaptersSEG */.ql.Cornerstone3D.Segmentation;
const TISSUE = {
  value: '85756007',
  schemeDesignator: 'SCT',
  meaning: 'Tissue'
};
const toCodeSequence = ({
  value,
  schemeDesignator,
  meaning
}) => ({
  CodeValue: value,
  CodingSchemeDesignator: schemeDesignator,
  CodeMeaning: meaning
});
class ExportNotAllowedError extends Error {}

/**
 * Generates the DICOM SEG, and returns it with the segments it holds and their SegmentNumber.
 */
function createDicomSEG(segmentationId, options, segmentationService, characterizedSegments) {
  const segmentation = tools_dist_esm.segmentation.state.getSegmentation(segmentationId);
  const {
    imageIds
  } = segmentation.representationData.Labelmap;
  const segImages = sortByPosition(imageIds.map(imageId => esm.cache.getImage(imageId)));
  const referencedImages = segImages.map(image => esm.cache.getImage(image.referencedImageId));
  const labelmaps2D = [];
  let z = 0;
  for (const segImage of segImages) {
    const segmentsOnLabelmap = new Set();
    const pixelData = segImage.getPixelData();
    const {
      rows,
      columns
    } = segImage;

    // Use a single pass through the pixel data
    for (let i = 0; i < pixelData.length; i++) {
      const segment = pixelData[i];
      if (segment !== 0) {
        segmentsOnLabelmap.add(segment);
      }
    }
    labelmaps2D[z++] = {
      segmentsOnLabelmap: Array.from(segmentsOnLabelmap),
      pixelData,
      rows,
      columns
    };
  }
  const allSegmentsOnLabelmap = labelmaps2D.map(labelmap => labelmap.segmentsOnLabelmap);
  const labelmap3D = {
    segmentsOnLabelmap: Array.from(new Set(allSegmentsOnLabelmap.flat())),
    metadata: [],
    labelmaps2D
  };
  const segmentationInOHIF = segmentationService.getSegmentation(segmentationId);
  const representations = segmentationService.getRepresentationsForSegmentation(segmentationId);
  const problems = findExportProblems(Object.values(segmentationInOHIF.segments).filter(Boolean), labelmap3D.segmentsOnLabelmap, characterizedSegments);
  if (problems.length > 0) {
    throw new ExportNotAllowedError(problems.join(' '));
  }
  const exportedSegments = numberSegments(labelmap3D.segmentsOnLabelmap, characterizedSegments);
  renumberLabelmap(labelmap3D, exportedSegments);
  exportedSegments.forEach(exportedSegment => {
    const {
      segmentIndex,
      segmentNumber
    } = exportedSegment;
    const segment = segmentationInOHIF.segments[segmentIndex];
    const {
      label
    } = segment;
    const finding = getFinding(exportedSegment);
    const firstRepresentation = representations[0];
    const color = segmentationService.getSegmentColor(firstRepresentation.viewportId, segmentationId, segmentIndex);
    const RecommendedDisplayCIELabValue = dcmjs_es/* default.data */.Ay.data.Colors.rgb2DICOMLAB(color.slice(0, 3).map(value => value / 255)).map(value => Math.round(value));
    const segmentMetadata = {
      SegmentNumber: segmentNumber.toString(),
      SegmentLabel: label,
      SegmentAlgorithmType: segment?.algorithmType || 'MANUAL',
      SegmentAlgorithmName: segment?.algorithmName || 'OHIF Brush',
      RecommendedDisplayCIELabValue,
      // Declared with the answer in the configuration. By default, the answer itself is the type.
      SegmentedPropertyCategoryCodeSequence: toCodeSequence(finding.segmentedPropertyCategory ?? TISSUE),
      SegmentedPropertyTypeCodeSequence: toCodeSequence(finding.segmentedPropertyType ?? finding)
    };
    labelmap3D.metadata[segmentNumber] = segmentMetadata;
  });
  const generatedSegmentation = generateSegmentation(referencedImages, labelmap3D, esm.metaData, options);
  const {
    SegmentSequence
  } = generatedSegmentation.dataset;
  assertSegmentsMatch(generatedSegmentation.dataset, exportedSegments);
  assertFramePositionsMatch(generatedSegmentation.dataset, labelmap3D.labelmaps2D, segImages);

  // dcmjs only copies the attributes it knows when it renumbers the segments, so the tracking
  // identifiers have to be added afterwards.
  exportedSegments.forEach(({
    trackingID,
    trackingUID
  }, position) => {
    SegmentSequence[position].TrackingID = trackingID;
    SegmentSequence[position].TrackingUID = trackingUID;
  });
  completeSourceImageReferences(generatedSegmentation.dataset);
  return {
    segmentation: generatedSegmentation,
    exportedSegments
  };
}

// Recent versions of the adapter reference the source image of each frame without the class of the
// image nor the codes stating the purpose of the reference, all of which are required.
function completeSourceImageReferences(dataset) {
  const asArray = value => value ? [value].flat() : [];
  const sopClassUIDs = new Map(asArray(dataset.ReferencedSeriesSequence).flatMap(series => asArray(series.ReferencedInstanceSequence)).map(image => [image.ReferencedSOPInstanceUID, image.ReferencedSOPClassUID]));
  asArray(dataset.PerFrameFunctionalGroupsSequence).flatMap(frame => asArray(frame.DerivationImageSequence)).forEach(derivation => {
    derivation.DerivationCodeSequence ??= toCodeSequence({
      value: '113076',
      schemeDesignator: 'DCM',
      meaning: 'Segmentation'
    });
    asArray(derivation.SourceImageSequence).forEach(image => {
      image.ReferencedSOPClassUID ??= sopClassUIDs.get(image.ReferencedSOPInstanceUID);
      image.PurposeOfReferenceCodeSequence ??= toCodeSequence({
        value: '121322',
        schemeDesignator: 'DCM',
        meaning: 'Source image for image processing operation'
      });
    });
  });
}

// Replaces each segmentIndex by its SegmentNumber, in copies of the pixel data of the viewer.
function renumberLabelmap(labelmap3D, exportedSegments) {
  const numbers = new Map(exportedSegments.map(s => [s.segmentIndex, s.segmentNumber]));
  labelmap3D.segmentsOnLabelmap = exportedSegments.map(s => s.segmentNumber);
  labelmap3D.labelmaps2D = labelmap3D.labelmaps2D.map(labelmap2D => ({
    ...labelmap2D,
    segmentsOnLabelmap: labelmap2D.segmentsOnLabelmap.map(index => numbers.get(index)),
    pixelData: labelmap2D.pixelData.map(index => numbers.get(index) ?? 0)
  }));
}
;// ../../../custom/extensions/segmentation-workflow/src/services/dicom/sr.ts

const {
  CodedConcept
} = dcmjs_es/* default.sr */.Ay.sr.coding;
const {
  CodeContentItem,
  ContainerContentItem,
  RelationshipTypes,
  TextContentItem,
  ImageContentItem,
  PNameContentItem,
  UIDRefContentItem
} = dcmjs_es/* default.sr */.Ay.sr.valueTypes;
const {
  StructuredReport
} = dcmjs_es/* default.derivations */.Ay.derivations;
const dcm = (value, meaning) => new CodedConcept({
  value,
  schemeDesignator: 'DCM',
  meaning
});
const toConcept = ({
  value,
  schemeDesignator,
  meaning
}) => new CodedConcept({
  value,
  schemeDesignator,
  meaning
});

/**
 * Generates the report of a DICOM SEG: an Enhanced SR following TID 1500 (Measurement Report),
 * with one TID 1411 group (Volumetric ROI Measurements and Qualitative Evaluations) per segment.
 * The groups only carry qualitative evaluations; measurements are optional in TID 1411.
 */
function createDicomSRForSegmentation(segDataset, exportedSegments, authorName) {
  const sr = new StructuredReport([segDataset]);
  sr.dataset.SeriesDescription = 'Characteristics';
  sr.dataset.InstanceNumber = '1';
  sr.dataset.CompletionFlag = 'COMPLETE';
  sr.dataset.VerificationFlag = 'UNVERIFIED';
  sr.dataset.ReferencedPerformedProcedureStepSequence = [];
  sr.dataset.PerformedProcedureCodeSequence = [];
  // Set by dcmjs on every derived object, but not an attribute of structured reports.
  delete sr.dataset.ImageComments;
  sr.dataset.AuthorObserverSequence = [{
    InstitutionName: window.config?.['institutionName'] || '',
    InstitutionCodeSequence: [],
    ObserverType: 'PSN',
    PersonName: authorName,
    PersonIdentificationCodeSequence: []
  }];
  sr.dataset.CurrentRequestedProcedureEvidenceSequence = [{
    StudyInstanceUID: segDataset.StudyInstanceUID,
    ReferencedSeriesSequence: [{
      SeriesInstanceUID: segDataset.SeriesInstanceUID,
      ReferencedSOPSequence: [{
        ReferencedSOPClassUID: segDataset.SOPClassUID,
        ReferencedSOPInstanceUID: segDataset.SOPInstanceUID
      }]
    }]
  }];
  if (typeof sr.dataset.SpecificCharacterSet === 'undefined') {
    sr.dataset.SpecificCharacterSet = 'ISO_IR 192';
  }
  Object.assign(sr.dataset, makeRootContainer(segDataset, exportedSegments, authorName));
  return sr;
}

// TID 1500 - Measurement Report
function makeRootContainer(segDataset, exportedSegments, authorName) {
  const root = new ContainerContentItem({
    name: dcm('126000', 'Imaging Measurement Report'),
    templateID: '1500'
  });
  const imagingMeasurements = new ContainerContentItem({
    name: dcm('126010', 'Imaging Measurements'),
    relationshipType: RelationshipTypes.CONTAINS
  });
  const sourceSeriesUID = getSourceSeriesUID(segDataset);
  imagingMeasurements.ContentSequence = exportedSegments.map(segment => makeMeasurementGroup(segDataset, sourceSeriesUID, segment));
  root.ContentSequence = [
  // TID 1001 - Observation Context
  new CodeContentItem({
    name: dcm('121005', 'Observer Type'),
    value: dcm('121006', 'Person'),
    relationshipType: RelationshipTypes.HAS_OBS_CONTEXT
  }), new PNameContentItem({
    name: dcm('121008', 'Person Observer Name'),
    value: authorName,
    relationshipType: RelationshipTypes.HAS_OBS_CONTEXT
  }), imagingMeasurements];
  return root;
}

// TID 1411 - Volumetric ROI Measurements and Qualitative Evaluations
function makeMeasurementGroup(segDataset, sourceSeriesUID, segment) {
  const group = new ContainerContentItem({
    name: dcm('125007', 'Measurement Group'),
    relationshipType: RelationshipTypes.CONTAINS,
    templateID: '1411'
  });
  const referencedSegment = new ImageContentItem({
    name: dcm('121191', 'Referenced Segment'),
    relationshipType: RelationshipTypes.CONTAINS,
    referencedSOPClassUID: segDataset.SOPClassUID,
    referencedSOPInstanceUID: segDataset.SOPInstanceUID
  });
  // The dcmjs ImageContentItem constructor does not write the ReferencedSegmentNumber.
  referencedSegment.ReferencedSOPSequence[0].ReferencedSegmentNumber = segment.segmentNumber;
  group.ContentSequence = [
  // The tracking identifiers are those of the segment in the DICOM SEG.
  new TextContentItem({
    name: dcm('112039', 'Tracking Identifier'),
    value: segment.trackingID,
    relationshipType: RelationshipTypes.HAS_OBS_CONTEXT
  }), new UIDRefContentItem({
    name: dcm('112040', 'Tracking Unique Identifier'),
    value: segment.trackingUID,
    relationshipType: RelationshipTypes.HAS_OBS_CONTEXT
  }), ...segment.characteristics.filter(c => c.isSegmentationLabel).map(makeFinding), referencedSegment, new UIDRefContentItem({
    name: dcm('121232', 'Source series for segmentation'),
    value: sourceSeriesUID,
    relationshipType: RelationshipTypes.CONTAINS
  }), ...segment.characteristics.filter(c => !c.isSegmentationLabel).map(makeEvaluation)];
  return group;
}
const makeFinding = ({
  characteristic
}) => new CodeContentItem({
  name: dcm('121071', 'Finding'),
  value: toConcept(characteristic),
  relationshipType: RelationshipTypes.CONTAINS
});

// A qualitative evaluation: a coded answer, or a text for the comment.
function makeEvaluation({
  ConceptNameCodeSequence,
  characteristic
}) {
  const name = toConcept(ConceptNameCodeSequence);
  const relationshipType = RelationshipTypes.CONTAINS;
  return typeof characteristic === 'string' ? new TextContentItem({
    name,
    value: characteristic,
    relationshipType
  }) : new CodeContentItem({
    name,
    value: toConcept(characteristic),
    relationshipType
  });
}
function getSourceSeriesUID(segDataset) {
  const [series] = [segDataset.ReferencedSeriesSequence].flat();
  if (!series?.SeriesInstanceUID) {
    throw new Error('The DICOM SEG does not reference its source series.');
  }
  return series.SeriesInstanceUID;
}
;// ../../../custom/extensions/segmentation-workflow/src/services/dicom/utils.ts
/**
 * Convert a simple Western name like "Bob Smith" to DICOM PN: "SMITH^BOB".
 * Assumes format: "Given [Middle ...] Family" OR "Family, Given [Middle ...]".
 * Returns only the alphabetic group.
 */
function toDICOMPN(name, locale) {
  const cleaned = name.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return '';
  }

  // If there's a comma, assume "Family, Given Middle..."
  let givenParts = [];
  let family = '';
  if (cleaned.includes(',')) {
    const [familyRaw, restRaw] = cleaned.split(',', 2).map(s => s.trim());
    family = familyRaw;
    givenParts = restRaw ? restRaw.split(' ').filter(Boolean) : [];
  } else {
    // Assume last token is family name; preceding tokens are given/middle
    const parts = cleaned.split(' ').filter(Boolean);
    if (parts.length === 1) {
      // Single token => treat as family only
      family = parts[0];
    } else {
      family = parts[parts.length - 1];
      givenParts = parts.slice(0, -1);
    }
  }
  const given = givenParts[0] ?? '';
  const middle = givenParts.slice(1).join(' ');

  // Uppercase (DICOM PN is case-sensitive but many systems store alphabetic in uppercase)
  const up = s => locale ? s.toLocaleUpperCase(locale) : s.toUpperCase();
  const familyUP = up(family);
  const givenUP = up(given);
  const middleUP = middle ? up(middle) : '';

  // Construct "Family^Given^Middle" (omit empty trailing components)
  const components = [familyUP, givenUP, middleUP];
  while (components.length && !components[components.length - 1]) {
    components.pop();
  }
  return components.join('^');
}
function retrieveUserName() {
  const oidcConfig = window.config?.oidc?.[0];
  if (!oidcConfig) return '';
  const authority = oidcConfig.authority || '';
  const clientId = oidcConfig.client_id || '';
  const azureADKey = `oidc.user:${authority}:${clientId}`;
  const rawData = sessionStorage.getItem(azureADKey);
  if (!rawData) {
    console.error('No OIDC session found: the author will be recorded as unknown.');
    return '';
  }
  try {
    const parsed = JSON.parse(rawData);
    const rawName = parsed.profile?.name || '';
    const name = rawName.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return name;
  } catch {
    console.error('The OIDC session could not be read: the author will be recorded as unknown.');
    return '';
  }
}
;// ../../../custom/extensions/segmentation-workflow/src/services/onSegmentationComplete.ts





const {
  /* downloadDICOMData */ "vk": downloadDICOMData
} = dist_esm/* helpers */._$;

// Identifies the software, and its version, which wrote the objects.
const EQUIPMENT = {
  Manufacturer: 'PARADIM',
  ManufacturerModelName: 'ohif-dicom-annotator',
  SoftwareVersions: version
};
async function onSegmentationComplete(segmentationId, segmentationCharacteristics, activeDatasource, serviceManager, download = false) {
  const {
    segmentationService,
    uiNotificationService
  } = serviceManager.services;
  const authorName = toDICOMPN(retrieveUserName()) || 'UNKNOWN^AUTHOR';
  let segDataset;
  let srDataset;

  // Both objects are generated before any of them is stored: if the report can not be linked to
  // the segments with certainty, nothing is exported.
  try {
    const {
      segmentation,
      exportedSegments
    } = createDicomSEG(segmentationId, {}, segmentationService, segmentationCharacteristics?.segments ?? []);
    segDataset = segmentation.dataset;
    segDataset.SeriesDescription = 'Segmentation';
    srDataset = createDicomSRForSegmentation(segDataset, exportedSegments, authorName).dataset;
    Object.assign(segDataset, EQUIPMENT);
    Object.assign(srDataset, EQUIPMENT);
  } catch (error) {
    console.error('Segmentation export cancelled:', error);
    uiNotificationService.show({
      title: 'Segmentation not exported',
      message: error instanceof ExportNotAllowedError ? error.message : `The DICOM objects could not be generated. ${error.message}`,
      type: 'error'
    });
    return;
  }

  // If the CT StudyID==='', ohif add "No Study ID". This revert to the original value.
  // ---------------------------------------------
  if (segDataset.StudyID === 'No Study ID') {
    segDataset.StudyID = '';
  }
  if (srDataset.StudyID === 'No Study ID') {
    srDataset.StudyID = '';
  }
  segDataset.ContentCreatorName = authorName;

  // Store SEG and SR
  // ------------
  if (download) {
    const timestamp = new Date().toISOString().slice(0, 10);
    downloadDICOMData(segDataset, `seg_${timestamp}.dcm`);
    downloadDICOMData(srDataset, `sr_${timestamp}.dcm`);
  } else {
    uiNotificationService.show({
      title: 'Segmentation being stored',
      message: 'Wait for the confirmation before leaving the page.',
      type: 'info'
    });

    // The report is only sent once its segmentation is stored, so that it never refers to a
    // missing object.
    let isSegStored = false;
    try {
      await activeDatasource.store.dicom(segDataset);
      isSegStored = true;
      await activeDatasource.store.dicom(srDataset);
    } catch (error) {
      console.error('Segmentation storage failed:', error);
      uiNotificationService.show({
        title: isSegStored ? 'Report not stored' : 'Segmentation not stored',
        message: isSegStored ? 'The segmentation was stored, but the archive did not confirm its report. Complete the segmentation again to store both.' : 'The archive did not confirm the storage. Complete the segmentation again.',
        type: 'error'
      });
      return;
    }
  }
  uiNotificationService.show({
    title: 'On Segmentation Complete',
    message: 'Segmentation complete',
    type: 'success'
  });
}
;// ../../../custom/extensions/segmentation-workflow/src/components/SegmentationTable/CustomDropdownMenuContent.tsx







/**
 * Custom dropdown menu component for segmentation panel that uses context for data
 */
const CustomDropdownMenuContent = () => {
  const {
    commandsManager,
    extensionManager,
    servicesManager
  } = (0,core_src/* useSystem */.Jg)();
  const activeDataSource = extensionManager.getActiveDataSource()[0];
  const {
    t
  } = (0,es/* useTranslation */.Bd)('SegmentationTable');
  const characteristicStore = (0,SegmentationTable_characteristicStore/* useCharacteristicStore */.W)();
  const {
    onSegmentationAdd,
    onSegmentationRemoveFromViewport,
    onSegmentationEdit,
    onSegmentationDelete,
    exportOptions,
    activeSegmentation,
    activeSegmentationId
  } = (0,ui_next_src/* useSegmentationTableContext */.dQ$)('CustomDropdownMenu');

  // Try to get segmentation data from expanded context first, fall back to table context
  let segmentation;
  let segmentationId;
  let allowExport = false;
  try {
    // Try to get from expanded context
    const context = (0,ui_next_src/* useSegmentationExpanded */.dPM)();
    segmentation = context.segmentation;
    segmentationId = segmentation.segmentationId;
  } catch (e) {
    // If not in expanded context, fallback to active segmentation from table context
    segmentation = activeSegmentation;
    segmentationId = activeSegmentationId;
  }

  // Determine if export is allowed for this segmentation
  if (exportOptions && segmentationId) {
    const exportOption = exportOptions.find(opt => opt.segmentationId === segmentationId);
    allowExport = exportOption?.isExportable || false;
  }
  if (!segmentation || !segmentationId) {
    return null;
  }
  const actions = {
    onSegmentationComplete: segmentationId => {
      const segmentationCharacteristics = characteristicStore.segmentations.find(segmentationChar => {
        return segmentationChar.segmentationId === segmentationId;
      });
      onSegmentationComplete(segmentationId, segmentationCharacteristics, activeDataSource, servicesManager, false);
    },
    onSegmentationCompleteDownload: segmentationId => {
      const segmentationCharacteristics = characteristicStore.segmentations.find(segmentationChar => {
        return segmentationChar.segmentationId === segmentationId;
      });
      onSegmentationComplete(segmentationId, segmentationCharacteristics, activeDataSource, servicesManager, true);
    },
    onSegmentationDownloadRTSS: segmentationId => {
      commandsManager.run('downloadRTSS', {
        segmentationId
      });
    },
    downloadCSVSegmentationReport: segmentationId => {
      commandsManager.run('downloadCSVSegmentationReport', {
        segmentationId
      });
    }
  };
  return /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuContent */.SQm, {
    align: "start"
  }, /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuLabel */.lpj, null, t('Manage Current Segmentation')), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => {
      e.preventDefault();
      actions.onSegmentationCompleteDownload(segmentationId);
    }
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Export, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, t('Complete and Download'))), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: () => onSegmentationEdit(segmentationId)
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Rename, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, t('Rename'))), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuSub */.lvB, null, /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuSubTrigger */.nVd, {
    className: "pl-1"
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Download, {
    className: "text-foreground"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2"
  }, t('Download'))), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuPortal */.dce, null, /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuSubContent */.M56, null, /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => {
      e.preventDefault();
      actions.downloadCSVSegmentationReport(segmentationId);
    }
  }, t('CSV Report')), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: e => {
      e.preventDefault();
      actions.onSegmentationDownloadRTSS(segmentationId);
    },
    disabled: !allowExport
  }, t('DICOM RTSS'))))), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuSeparator */.mBJ, null), /*#__PURE__*/react.createElement(ui_next_src/* DropdownMenuItem */._26, {
    onClick: () => onSegmentationDelete(segmentationId)
  }, /*#__PURE__*/react.createElement(ui_next_src/* Icons */.FI1.Delete, {
    className: "text-red-600"
  }), /*#__PURE__*/react.createElement("span", {
    className: "pl-2 text-red-600"
  }, t('Delete'))));
};
;// ../../../custom/extensions/segmentation-workflow/src/components/PanelSegmentation.tsx








function PanelSegmentation({
  children
}) {
  const {
    commandsManager,
    servicesManager
  } = (0,core_src/* useSystem */.Jg)();
  const {
    customizationService,
    displaySetService,
    segmentationService
  } = servicesManager.services;
  const {
    segmentationsWithRepresentations,
    disabled
  } = (0,src.useActiveViewportSegmentationRepresentations)({
    servicesManager
  });

  // Extract customization options
  const segmentationTableMode = customizationService.getCustomization('panelSegmentation.tableMode');
  const onSegmentationAdd = () => {
    const {
      viewportGridService
    } = servicesManager.services;
    const viewportId = viewportGridService.getState().activeViewportId;
    commandsManager.run('createLabelmapForViewport', {
      viewportId,
      options: {
        label: 'Segmentation'
      }
    }).then(segmentationId => {
      // This set the Automatically created Segment to "TODO".
      const segmentation = segmentationService.getSegmentation(segmentationId);
      Object.values(segmentation.segments).forEach(segment => {
        segmentationService.setSegmentLabel(segmentationId, segment.segmentIndex, 'TODO');
      });
    });
  };
  const disableEditing = customizationService.getCustomization('panelSegmentation.disableEditing');
  const showAddSegment = customizationService.getCustomization('panelSegmentation.showAddSegment');
  const CustomSegmentStatisticsHeader = customizationService.getCustomization('panelSegmentation.customSegmentStatisticsHeader');

  // Create handlers object for all command runs
  const handlers = {
    onSegmentationClick: segmentationId => {
      commandsManager.run('setActiveSegmentation', {
        segmentationId
      });
    },
    onSegmentAdd: segmentationId => {
      segmentationService.addSegment(segmentationId, {
        label: 'TODO'
      });
    },
    onSegmentClick: (segmentationId, segmentIndex) => {
      commandsManager.run('setActiveSegmentAndCenter', {
        segmentationId,
        segmentIndex
      });
    },
    onSegmentEdit: (segmentationId, segmentIndex) => {
      const position = {
        x: window.innerWidth * 0.45,
        y: window.innerHeight * 0.05
      };
      editSegment(segmentationId, segmentIndex, servicesManager, position);
    },
    onSegmentationEdit: segmentationId => {
      commandsManager.run('editSegmentationLabel', {
        segmentationId
      });
    },
    onSegmentColorClick: (segmentationId, segmentIndex) => {
      commandsManager.run('editSegmentColor', {
        segmentationId,
        segmentIndex
      });
    },
    onSegmentDelete: (segmentationId, segmentIndex) => {
      commandsManager.run('deleteSegment', {
        segmentationId,
        segmentIndex
      });

      // Delete from the characteristic store
      const {
        deleteSegmentCharacteristics
      } = SegmentationTable_characteristicStore/* useCharacteristicStore */.W.getState();
      deleteSegmentCharacteristics(segmentationId, String(segmentIndex));
    },
    onToggleSegmentVisibility: (segmentationId, segmentIndex, type) => {
      commandsManager.run('toggleSegmentVisibility', {
        segmentationId,
        segmentIndex,
        type
      });
    },
    onToggleSegmentLock: (segmentationId, segmentIndex) => {
      commandsManager.run('toggleSegmentLock', {
        segmentationId,
        segmentIndex
      });
    },
    onToggleSegmentationRepresentationVisibility: (segmentationId, type) => {
      commandsManager.run('toggleSegmentationVisibility', {
        segmentationId,
        type
      });
    },
    onSegmentationDownload: segmentationId => {
      commandsManager.run('downloadSegmentation', {
        segmentationId
      });
    },
    setStyle: (segmentationId, type, key, value) => {
      commandsManager.run('setSegmentationStyle', {
        segmentationId,
        type,
        key,
        value
      });
    },
    toggleRenderInactiveSegmentations: () => {
      commandsManager.run('toggleRenderInactiveSegmentations');
    },
    onSegmentationRemoveFromViewport: segmentationId => {
      commandsManager.run('removeSegmentationFromViewport', {
        segmentationId
      });
    },
    onSegmentationDelete: segmentationId => {
      commandsManager.run('deleteSegmentation', {
        segmentationId
      });
    },
    setFillAlpha: ({
      type
    }, value) => {
      commandsManager.run('setFillAlpha', {
        type,
        value
      });
    },
    setOutlineWidth: ({
      type
    }, value) => {
      commandsManager.run('setOutlineWidth', {
        type,
        value
      });
    },
    setRenderFill: ({
      type
    }, value) => {
      commandsManager.run('setRenderFill', {
        type,
        value
      });
    },
    setRenderOutline: ({
      type
    }, value) => {
      commandsManager.run('setRenderOutline', {
        type,
        value
      });
    },
    setFillAlphaInactive: ({
      type
    }, value) => {
      commandsManager.run('setFillAlphaInactive', {
        type,
        value
      });
    },
    getRenderInactiveSegmentations: () => {
      return commandsManager.run('getRenderInactiveSegmentations');
    }
  };

  // Generate export options
  const exportOptions = segmentationsWithRepresentations.map(({
    segmentation
  }) => {
    const {
      representationData,
      segmentationId
    } = segmentation;
    const {
      Labelmap
    } = representationData;
    if (!Labelmap) {
      return {
        segmentationId,
        isExportable: true
      };
    }
    const referencedImageIds = Labelmap.referencedImageIds;
    const firstImageId = referencedImageIds[0];
    const instance = esm.metaData.get('instance', firstImageId);
    if (!instance) {
      return {
        segmentationId,
        isExportable: false
      };
    }
    const SOPInstanceUID = instance.SOPInstanceUID || instance.SopInstanceUID;
    const SeriesInstanceUID = instance.SeriesInstanceUID;
    const displaySet = displaySetService.getDisplaySetForSOPInstanceUID(SOPInstanceUID, SeriesInstanceUID);
    return {
      segmentationId,
      isExportable: displaySet?.isReconstructable
    };
  });

  // Common props for SegmentationTable
  const tableProps = {
    disabled,
    data: segmentationsWithRepresentations,
    mode: segmentationTableMode,
    title: 'Segmentations',
    exportOptions,
    disableEditing,
    onSegmentationAdd,
    showAddSegment,
    renderInactiveSegmentations: handlers.getRenderInactiveSegmentations(),
    ...handlers
  };
  const renderSegments = () => {
    const component = /*#__PURE__*/react.createElement(SegmentationTable.Segments, null, /*#__PURE__*/react.createElement(SegmentationTable.SegmentStatistics.Header, null, /*#__PURE__*/react.createElement(CustomSegmentStatisticsHeader, null)), /*#__PURE__*/react.createElement(SegmentationTable.SegmentStatistics.Body, null));
    return component;
  };

  // Render content based on mode
  const renderModeContent = () => {
    if (tableProps.mode === 'collapsed') {
      return /*#__PURE__*/react.createElement(SegmentationTable.Collapsed, null, /*#__PURE__*/react.createElement(SegmentationTable.Collapsed.Header, null, /*#__PURE__*/react.createElement(SegmentationTable.Collapsed.DropdownMenu, null, /*#__PURE__*/react.createElement(CustomDropdownMenuContent, null)), /*#__PURE__*/react.createElement(SegmentationTable.Collapsed.Selector, null), /*#__PURE__*/react.createElement(SegmentationTable.Collapsed.Info, null)), /*#__PURE__*/react.createElement(SegmentationTable.Collapsed.Content, null, /*#__PURE__*/react.createElement(SegmentationTable.AddSegmentRow, null), renderSegments()));
    }
    return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(SegmentationTable.Expanded, null, /*#__PURE__*/react.createElement(SegmentationTable.Expanded.Header, null, /*#__PURE__*/react.createElement(SegmentationTable.Expanded.DropdownMenu, null, /*#__PURE__*/react.createElement(CustomDropdownMenuContent, null)), /*#__PURE__*/react.createElement(SegmentationTable.Expanded.Label, null), /*#__PURE__*/react.createElement(SegmentationTable.Expanded.Info, null)), /*#__PURE__*/react.createElement(SegmentationTable.Expanded.Content, null, /*#__PURE__*/react.createElement(SegmentationTable.AddSegmentRow, null), renderSegments())));
  };
  return /*#__PURE__*/react.createElement(SegmentationTable, tableProps, children, /*#__PURE__*/react.createElement(SegmentationTable.Config, null), /*#__PURE__*/react.createElement(SegmentationTable.AddSegmentationRow, null), renderModeContent(), /*#__PURE__*/react.createElement(components_LoadingIndicator, null));
}
;// ../../../custom/extensions/segmentation-workflow/src/components/PatientPanel.tsx



function PatientPanel({
  servicesManager
}) {
  const {
    patientInfo
  } = (0,default_src.usePatientInfo)(servicesManager);
  return /*#__PURE__*/react.createElement("div", {
    className: "text-primary-light flex flex-col space-y-1",
    style: {
      paddingTop: '1em',
      paddingBottom: '1em'
    }
  }, /*#__PURE__*/react.createElement(ui_next_src/* Label */.JU7, null, "Patient Name"), /*#__PURE__*/react.createElement("p", {
    className: "text-sm"
  }, patientInfo.PatientName, /*#__PURE__*/react.createElement(ui_next_src/* Button */.$nd, {
    size: 'sm',
    style: {
      marginLeft: '1em'
    },
    onClick: () => navigator.clipboard.writeText(patientInfo.PatientName)
  }, "Copy")), /*#__PURE__*/react.createElement(ui_next_src/* Label */.JU7, null, "Patient ID"), /*#__PURE__*/react.createElement("p", {
    className: "text-sm"
  }, patientInfo.PatientID, /*#__PURE__*/react.createElement(ui_next_src/* Button */.$nd, {
    size: 'sm',
    style: {
      marginLeft: '1em'
    },
    onClick: () => navigator.clipboard.writeText(patientInfo.PatientID)
  }, "Copy")));
}
/* harmony default export */ const components_PatientPanel = (PatientPanel);
;// ../../../custom/extensions/segmentation-workflow/src/index.tsx






const segmentationWorkflowExtension = {
  ...src["default"],
  id: id,
  getPanelModule: ({
    servicesManager,
    commandsManager,
    extensionManager
  }) => {
    const segmentationPanel = ({
      configuration
    }) => {
      return /*#__PURE__*/react.createElement(react.Fragment, null, /*#__PURE__*/react.createElement(components_PatientPanel, {
        servicesManager: servicesManager
      }), /*#__PURE__*/react.createElement(default_src.Toolbox, {
        buttonSectionId: "segmentationToolbox",
        title: "Segmentation Tools"
      }), /*#__PURE__*/react.createElement(PanelSegmentation, {
        commandsManager: commandsManager,
        servicesManager: servicesManager,
        extensionManager: extensionManager,
        configuration: {
          ...configuration
        }
      }));
    };
    return [{
      name: 'panelSegmentationWorkflow',
      iconName: 'tab-segmentation',
      iconLabel: 'Segmentation Workflow',
      label: 'Segmentation Workflow',
      component: segmentationPanel
    }];
  }
};
/* harmony default export */ const segmentation_workflow_src = (segmentationWorkflowExtension);

/***/ })

}]);