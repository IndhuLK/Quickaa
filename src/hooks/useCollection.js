import { useState, useEffect } from 'react';
import { db } from '../config/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';

export const useCollection = (collectionName, _queryString) => {
    const [documents, setDocuments] = useState(null);
    const [error, setError] = useState(null);
    const [isPending, setIsPending] = useState(true);

    useEffect(() => {
        setIsPending(true);
        let ref = collection(db, collectionName);

        // If we have a query string (for filtering/ordering), we can use it here eventually
        // For now, let's just implement basic collection fetching
        // If complex querying is needed, we'll refactor to accept query constraints

        const unsubscribe = onSnapshot(ref, (snapshot) => {
            let results = [];
            snapshot.docs.forEach(doc => {
                results.push({ ...doc.data(), id: doc.id });
            });

            // Update state
            setDocuments(results);
            setError(null);
            setIsPending(false);
        }, (err) => {
            console.log(err);
            setError('Could not fetch the data');
            setIsPending(false);
        });

        return () => unsubscribe();

    }, [collectionName]); // Dependency array

    return { documents, error, isPending };
};
