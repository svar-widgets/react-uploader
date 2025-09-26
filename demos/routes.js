import BasicInit from './cases/BasicInit.jsx';
import ClientHandler from './cases/ClientHandler.jsx';
import CustomControls from './cases/CustomControls.jsx';
import OpenAPI from './cases/OpenAPI.jsx';
import DropAPI from './cases/DropAPI.jsx';
import Localization from './cases/Localization.jsx';

export const links = [
  ['/base/:skin', 'Basic usage', BasicInit, 'BasicInit'],
  ['/client/:skin', 'Client side handlers', ClientHandler, 'ClientHandler'],
  ['/controls/:skin', 'With button', CustomControls, 'CustomControls'],
  ['/api/:skin', 'Open API', OpenAPI, 'Open API'],
  ['/dropzone/:skin', 'Drop API', DropAPI, 'Drop API'],
  ['/locale/:skin', 'Localization', Localization, 'Localization'],
];
