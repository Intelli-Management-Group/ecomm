import { applyMiddleware, createStore } from "redux";
import { createLogger } from "redux-logger";
import { thunk } from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension'
import { rootReducer } from '../reducer'
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"



const persistConfig = {
    key: "root",
    storage
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

// redux-logger prints full state, including the user token, so keep it out of production.
const middleware = process.env.NODE_ENV === 'development'
    ? [createLogger(), thunk]
    : [thunk];

export const store = createStore(persistedReducer,
    composeWithDevTools(applyMiddleware(...middleware))
)


export const persistor = persistStore(store)

