import { ErrorInfo } from "@/types/error.js";

const errors: {[id: string]: ErrorInfo} = {};
errors['9999'] = {
    responseCode: 500,
    errorCode: '9999',
    defaultMessage: 'Internal server error occured.'
}

export default errors;