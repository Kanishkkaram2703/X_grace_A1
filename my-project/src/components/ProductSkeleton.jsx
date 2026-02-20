import React from 'react';

export default function ProductSkeleton() {
    return (
        <div className="bg-white rounded-lg overflow-hidden border border-gray-100 animate-pulse">
            <div className="aspect-square bg-gray-200" />
            <div className="p-4">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
                <div className="flex items-center justify-between">
                    <div className="h-6 bg-gray-200 rounded w-1/3" />
                    <div className="h-8 bg-gray-200 rounded-full w-24" />
                </div>
            </div>
        </div>
    );
}
