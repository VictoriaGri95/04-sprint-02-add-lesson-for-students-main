import { AxiosError } from 'axios'
import { Dispatch } from 'redux'
import { setAppErrorAC } from '../../app/app-reducer.ts'

export const handleError = (error: unknown, dispatch: Dispatch) => {
  let errorMessage
  if (error instanceof AxiosError) {
    errorMessage = dispatch(
      setAppErrorAC(error.response ? error.response?.data.errorMessages[0].message : error.message)
    )
  } else if (error instanceof Error) {
    errorMessage = dispatch(setAppErrorAC(error.message))
  } else {
    errorMessage = dispatch(setAppErrorAC('Something went wrong'))
  }

  console.log(errorMessage)
}
