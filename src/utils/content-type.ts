export enum HttpContentType {
  // Text
  TEXT_PLAIN = 'text/plain',
  TEXT_HTML = 'text/html',
  TEXT_CSS = 'text/css',
  TEXT_CSV = 'text/csv',
  TEXT_XML = 'text/xml',

  // JSON e XML
  APPLICATION_JSON = 'application/json',
  APPLICATION_XML = 'application/xml',

  // Formulários
  APPLICATION_X_WWW_FORM_URLENCODED = 'application/x-www-form-urlencoded',
  MULTIPART_FORM_DATA = 'multipart/form-data',

  // Arquivos e downloads
  APPLICATION_OCTET_STREAM = 'application/octet-stream',
  APPLICATION_PDF = 'application/pdf',
  APPLICATION_ZIP = 'application/zip',
  APPLICATION_GZIP = 'application/gzip',

  // Imagens
  IMAGE_JPEG = 'image/jpeg',
  IMAGE_PNG = 'image/png',
  IMAGE_GIF = 'image/gif',
  IMAGE_WEBP = 'image/webp',
  IMAGE_SVG_XML = 'image/svg+xml',

  // Áudio
  AUDIO_MPEG = 'audio/mpeg',
  AUDIO_OGG = 'audio/ogg',
  AUDIO_WAV = 'audio/wav',

  // Vídeo
  VIDEO_MP4 = 'video/mp4',
  VIDEO_MPEG = 'video/mpeg',
  VIDEO_WEBM = 'video/webm',

  // Outros
  APPLICATION_JAVASCRIPT = 'application/javascript',
  APPLICATION_MSWORD = 'application/msword',
  APPLICATION_VND_MS_EXCEL = 'application/vnd.ms-excel',
  APPLICATION_VND_OPENXMLFORMATS_OFFICEDOCUMENT_WORDPROCESSINGML_DOCUMENT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  APPLICATION_VND_OPENXMLFORMATS_OFFICEDOCUMENT_SPREADSHEETML_SHEET = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}
