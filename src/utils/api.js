const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export async function registerVisitor(data) {
    const response = await fetch(`${API_URL}/api/visitors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}

export async function getAllVisitors() {
    const response = await fetch(`${API_URL}/api/visitors`);
    return response.json();
}

export async function checkoutVisitor(id) {
    const response = await fetch(`${API_URL}/api/visitors/${id}/checkout`, {
        method: 'PUT'
    });
    return response.json();
}

export async function checkInStaff(data) {
    const response = await fetch(`${API_URL}/api/staff`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}

export async function getAllStaff() {
    const response = await fetch(`${API_URL}/api/staff`);
    return response.json();
}

export async function checkOutStaff(id) {
    const response = await fetch(`${API_URL}/api/staff/${id}/checkout`, {
        method: 'PUT'
    });
    return response.json();
}

export async function logVehicle(data) {
    const response = await fetch(`${API_URL}/api/vehicles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}

export async function getAllVehicles() {
    const response = await fetch(`${API_URL}/api/vehicles`);
    return response.json();
}

export async function logVehicleExit(id) {
    const response = await fetch(`${API_URL}/api/vehicles/${id}/exit`, {
        method: 'PUT'
    });
    return response.json();
}