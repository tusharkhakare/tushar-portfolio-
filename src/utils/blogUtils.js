import { collection, query, where, getDocs, getDoc, doc } from "firebase/firestore";
import { db } from "../config/firebase";

export const fetchAllPublishedBlogs = async () => {
    try {
        const q = query(
            collection(db, "blogs"),
            where("published", "==", true)
        );
        const querySnapshot = await getDocs(q);
        const blogs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Sort by createdAt descending locally to avoid requiring composite indexes
        return blogs.sort((a, b) => {
            const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
            const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
            return timeB - timeA;
        });
    } catch (err) {
        console.error("Error fetching blogs: ", err);
        return [];
    }
};

export const fetchBlogsByCategory = async (category) => {
    try {
        const q = query(
            collection(db, "blogs"),
            where("category", "==", category),
            where("published", "==", true)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
        console.error("Error fetching blogs: ", err);
        return [];
    }
};

export const fetchBlogBySlug = async (slug) => {
    try {
        const q = query(collection(db, "blogs"), where("slug", "==", slug));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            return { id: doc.id, ...doc.data() };
        }
        return null;
    } catch (err) {
        console.error("Error fetching blog by slug: ", err);
        return null;
    }
};
