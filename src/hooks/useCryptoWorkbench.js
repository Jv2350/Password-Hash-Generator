import { useEffect, useMemo, useState } from 'react'
import { algorithmCatalog, algorithmMap, buildDefaultOptions } from '../../shared/algorithmCatalog.js'
import { fetchAlgorithms, processOperation } from '../services/api.js'

const defaultAlgorithmId = 'aes'

export function useCryptoWorkbench() {
  const [algorithms, setAlgorithms] = useState(algorithmCatalog)
  const [selectedAlgorithmId, setSelectedAlgorithmId] = useState(defaultAlgorithmId)
  const [input, setInput] = useState('Meet me at the library at 5 PM.')
  const [verifyInput, setVerifyInput] = useState('Meet me at the library at 5 PM.')
  const [options, setOptions] = useState(buildDefaultOptions(defaultAlgorithmId))
  const [result, setResult] = useState(null)
  const [isBusy, setIsBusy] = useState(false)
  const [error, setError] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(true)

  const selectedAlgorithm = useMemo(
    () => algorithmMap[selectedAlgorithmId] || algorithmCatalog[0],
    [selectedAlgorithmId],
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  useEffect(() => {
    async function loadAlgorithms() {
      try {
        const payload = await fetchAlgorithms()
        if (payload.algorithms?.length) {
          setAlgorithms(payload.algorithms)
        }
      } catch {
        // Fallback to the locally imported catalog so the UI still works if the
        // backend catalog fetch is briefly unavailable during startup.
      }
    }

    loadAlgorithms()
  }, [])

  function handleAlgorithmChange(algorithmId) {
    setSelectedAlgorithmId(algorithmId)
    setOptions(buildDefaultOptions(algorithmId))
    setResult(null)
    setError('')
  }

  function updateOption(name, value) {
    setOptions((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function runAction(action) {
    setIsBusy(true)
    setError('')

    try {
      const payload = {
        algorithmId: selectedAlgorithmId,
        action,
        input,
        options: {
          ...options,
          storedHash: options.storedHash || result?.result || '',
        },
        compareAgainst: verifyInput,
      }

      const nextResult = await processOperation(payload)
      setResult({
        ...nextResult,
        action,
      })

      if (action === 'hash') {
        setOptions((current) => ({
          ...current,
          storedHash: nextResult.result,
        }))
      }
    } catch (processingError) {
      setError(processingError instanceof Error ? processingError.message : 'Operation failed.')
    } finally {
      setIsBusy(false)
    }
  }

  function exportJson() {
    if (!result) {
      return
    }

    const blob = new Blob(
      [
        JSON.stringify(
          {
            algorithm: selectedAlgorithm,
            input,
            verifyInput,
            options,
            result,
            exportedAt: new Date().toISOString(),
          },
          null,
          2,
        ),
      ],
      { type: 'application/json' },
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${selectedAlgorithmId}-crypto-result.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return {
    algorithms,
    selectedAlgorithm,
    selectedAlgorithmId,
    input,
    verifyInput,
    options,
    result,
    isBusy,
    error,
    isDarkMode,
    setInput,
    setVerifyInput,
    setIsDarkMode,
    handleAlgorithmChange,
    updateOption,
    runAction,
    exportJson,
  }
}

