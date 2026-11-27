const placeholderDownloadUrl =
  'https://github.com/your-org/ticket-scanner/releases/latest/download/ticket-scanner.apk'

export const appConfig = {
  apkDownloadUrl:
    import.meta.env.VITE_APK_DOWNLOAD_URL?.trim() || placeholderDownloadUrl,
  repositoryUrl:
    import.meta.env.VITE_GITHUB_REPO_URL?.trim() || '',
  version: import.meta.env.VITE_APP_VERSION?.trim() || 'Release pending',
  fileSize: import.meta.env.VITE_APK_FILE_SIZE?.trim() || 'Listed at release',
  minimumAndroid:
    import.meta.env.VITE_MIN_ANDROID_VERSION?.trim() || 'Android 8.0+',
}

export function isDownloadConfigured() {
  try {
    const url = new URL(appConfig.apkDownloadUrl)
    const releaseAssetPath =
      /^\/([^/]+)\/([^/]+)\/releases\/(?:latest\/download\/[^/]+\.apk|download\/[^/]+\/[^/]+\.apk)$/i
    const match = url.pathname.match(releaseAssetPath)

    return (
      url.protocol === 'https:' &&
      url.hostname === 'github.com' &&
      !url.port &&
      !url.username &&
      !url.password &&
      !url.hash &&
      match !== null &&
      !['owner', 'your-org'].includes(match[1].toLowerCase()) &&
      !['repo', 'your-repo'].includes(match[2].toLowerCase())
    )
  } catch {
    return false
  }
}

export function isRepositoryConfigured() {
  try {
    const url = new URL(appConfig.repositoryUrl)

    return (
      url.protocol === 'https:' &&
      url.hostname === 'github.com' &&
      !url.port &&
      !url.username &&
      !url.password &&
      /^\/[^/]+\/[^/]+\/?$/.test(url.pathname) &&
      !url.pathname.toLowerCase().includes('your-org') &&
      !url.pathname.toLowerCase().includes('/owner/') &&
      !url.pathname.toLowerCase().endsWith('/repo') &&
      !url.pathname.toLowerCase().endsWith('/your-repo')
    )
  } catch {
    return false
  }
}
