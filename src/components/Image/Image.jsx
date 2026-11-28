import './Image.scss'

/**
 * Image — картинка с обязательным alt и ленивой загрузкой по умолчанию.
 */
export default function Image({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  width,
  height,
  ...rest
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={`image ${className}`.trim()}
      loading={loading}
      decoding={decoding}
      width={width}
      height={height}
      {...rest}
    />
  )
}
