from resources import ambulances, fire_engines, police_units

def dispatch_resources(emergency_type):

    if emergency_type == "FIRE":
        return {
            "ambulances": ambulances[:2],
            "fire_engines": fire_engines[:2],
            "police": police_units[:1]
        }

    return {
        "ambulances": ambulances[:1],
        "fire_engines": fire_engines[:1],
        "police": police_units[:1]
    }