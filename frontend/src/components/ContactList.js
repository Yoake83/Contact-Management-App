import React from 'react';

const ContactList = ({ contacts, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Contacts ({contacts.length})
      </h2>
      
      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {contacts.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No contacts yet. Add your first contact!
          </p>
        ) : (
          contacts.map((contact) => (
            <div
              key={contact._id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {contact.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    📧 {contact.email}
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    📱 {contact.phone}
                  </p>
                  {contact.message && (
                    <p className="text-gray-500 text-sm mt-2 italic">
                      "{contact.message}"
                    </p>
                  )}
                </div>
                <button
                  onClick={() => onDelete(contact._id)}
                  className="ml-4 text-red-500 hover:text-red-700 font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ContactList;