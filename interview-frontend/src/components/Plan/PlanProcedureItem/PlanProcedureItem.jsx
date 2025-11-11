import React, { useState, useEffect } from "react";
import ReactSelect from "react-select";

const PlanProcedureItem = ({ procedure, users, removeAllUsers, setRemoveAllUsers }) => {
    const [selectedUsers, setSelectedUsers] = useState(null);

    useEffect(() => {
        const savedData = sessionStorage.getItem('formData');
        if (savedData) {
            try {
                const formData = JSON.parse(savedData);
                if(!selectedUsers)
                    setSelectedUsers(formData[procedure.procedureId] || null);
            } catch (error) {
                console.error('Error parsing saved form data:', error);
            }
        }
    },[])

    useEffect(() => {
        if(removeAllUsers){
            setSelectedUsers(null);
            setRemoveAllUsers(false);
            sessionStorage.removeItem('formData');
        }
    }, [removeAllUsers])

    const handleAssignUserToProcedure = (e) => {
        setSelectedUsers(e);
        
        const saveDate = sessionStorage.getItem('formData');
        const formDataFromSession = saveDate ? JSON.parse(saveDate) : {};
        formDataFromSession[procedure.procedureId] = e;
        sessionStorage.setItem('formData', JSON.stringify(formDataFromSession));
        
    };

    return (
        <>
        <div className="py-2">
            <div>
                {procedure.procedureTitle}
            </div>

            <ReactSelect
                className="mt-2"
                placeholder="Select User to Assign"
                isMulti={true}
                options={users}
                value={selectedUsers}
                onChange={(e) => handleAssignUserToProcedure(e)}
            />
        </div>
        </>
        
    );
};

export default PlanProcedureItem;
