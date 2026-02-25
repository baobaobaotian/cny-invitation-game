import { useState, useEffect, useCallback, useRef } from "react";
import { SystemAccess } from "@/components/SystemAccess";
import { Leaderboard } from "@/components/Leaderboard";
import { motion, AnimatePresence } from "framer-motion";
import { PixelText, PixelBlock } from "@/components/PixelText";

interface Ball {
    id: string;
    x: number;
    y: number;
    dx: number;
    dy: number;
    radius: number;
}

const EASTER_EGG_PIXELS = [{
    x: 21,
    y: 40
}, {
    x: 22,
    y: 40
}, {
    x: 23,
    y: 40
}, {
    x: 24,
    y: 40
}, {
    x: 25,
    y: 40
}, {
    x: 26,
    y: 40
}, {
    x: 20,
    y: 41
}, {
    x: 21,
    y: 41
}, {
    x: 22,
    y: 41
}, {
    x: 23,
    y: 41
}, {
    x: 24,
    y: 41
}, {
    x: 25,
    y: 41
}, {
    x: 26,
    y: 41
}, {
    x: 27,
    y: 41
}, {
    x: 19,
    y: 42
}, {
    x: 20,
    y: 42
}, {
    x: 21,
    y: 42
}, {
    x: 22,
    y: 42
}, {
    x: 23,
    y: 42
}, {
    x: 24,
    y: 42
}, {
    x: 25,
    y: 42
}, {
    x: 26,
    y: 42
}, {
    x: 27,
    y: 42
}, {
    x: 28,
    y: 42
}, {
    x: 18,
    y: 43
}, {
    x: 19,
    y: 43
}, {
    x: 20,
    y: 43
}, {
    x: 21,
    y: 43
}, {
    x: 22,
    y: 43
}, {
    x: 23,
    y: 43
}, {
    x: 24,
    y: 43
}, {
    x: 25,
    y: 43
}, {
    x: 26,
    y: 43
}, {
    x: 27,
    y: 43
}, {
    x: 28,
    y: 43
}, {
    x: 29,
    y: 43
}, {
    x: 17,
    y: 44
}, {
    x: 18,
    y: 44
}, {
    x: 19,
    y: 44
}, {
    x: 20,
    y: 44
}, {
    x: 21,
    y: 44
}, {
    x: 22,
    y: 44
}, {
    x: 23,
    y: 44
}, {
    x: 24,
    y: 44
}, {
    x: 25,
    y: 44
}, {
    x: 26,
    y: 44
}, {
    x: 27,
    y: 44
}, {
    x: 28,
    y: 44
}, {
    x: 29,
    y: 44
}, {
    x: 30,
    y: 44
}, {
    x: 15,
    y: 46
}, {
    x: 16,
    y: 46
}, {
    x: 17,
    y: 46
}, {
    x: 18,
    y: 46
}, {
    x: 19,
    y: 46
}, {
    x: 20,
    y: 46
}, {
    x: 21,
    y: 46
}, {
    x: 22,
    y: 46
}, {
    x: 23,
    y: 46
}, {
    x: 24,
    y: 46
}, {
    x: 25,
    y: 46
}, {
    x: 26,
    y: 46
}, {
    x: 27,
    y: 46
}, {
    x: 28,
    y: 46
}, {
    x: 29,
    y: 46
}, {
    x: 30,
    y: 46
}, {
    x: 31,
    y: 46
}, {
    x: 32,
    y: 46
}, {
    x: 14,
    y: 47
}, {
    x: 15,
    y: 47
}, {
    x: 16,
    y: 47
}, {
    x: 17,
    y: 47
}, {
    x: 18,
    y: 47
}, {
    x: 19,
    y: 47
}, {
    x: 20,
    y: 47
}, {
    x: 21,
    y: 47
}, {
    x: 22,
    y: 47
}, {
    x: 23,
    y: 47
}, {
    x: 24,
    y: 47
}, {
    x: 25,
    y: 47
}, {
    x: 26,
    y: 47
}, {
    x: 27,
    y: 47
}, {
    x: 28,
    y: 47
}, {
    x: 29,
    y: 47
}, {
    x: 30,
    y: 47
}, {
    x: 31,
    y: 47
}, {
    x: 32,
    y: 47
}, {
    x: 33,
    y: 47
}, {
    x: 13,
    y: 48
}, {
    x: 14,
    y: 48
}, {
    x: 15,
    y: 48
}, {
    x: 16,
    y: 48
}, {
    x: 17,
    y: 48
}, {
    x: 18,
    y: 48
}, {
    x: 19,
    y: 48
}, {
    x: 20,
    y: 48
}, {
    x: 21,
    y: 48
}, {
    x: 22,
    y: 48
}, {
    x: 23,
    y: 48
}, {
    x: 24,
    y: 48
}, {
    x: 25,
    y: 48
}, {
    x: 26,
    y: 48
}, {
    x: 27,
    y: 48
}, {
    x: 28,
    y: 48
}, {
    x: 29,
    y: 48
}, {
    x: 30,
    y: 48
}, {
    x: 31,
    y: 48
}, {
    x: 32,
    y: 48
}, {
    x: 33,
    y: 48
}, {
    x: 34,
    y: 48
}, {
    x: 12,
    y: 49
}, {
    x: 13,
    y: 49
}, {
    x: 14,
    y: 49
}, {
    x: 15,
    y: 49
}, {
    x: 16,
    y: 49
}, {
    x: 17,
    y: 49
}, {
    x: 18,
    y: 49
}, {
    x: 19,
    y: 49
}, {
    x: 20,
    y: 49
}, {
    x: 21,
    y: 49
}, {
    x: 22,
    y: 49
}, {
    x: 23,
    y: 49
}, {
    x: 24,
    y: 49
}, {
    x: 25,
    y: 49
}, {
    x: 26,
    y: 49
}, {
    x: 27,
    y: 49
}, {
    x: 28,
    y: 49
}, {
    x: 29,
    y: 49
}, {
    x: 30,
    y: 49
}, {
    x: 31,
    y: 49
}, {
    x: 32,
    y: 49
}, {
    x: 33,
    y: 49
}, {
    x: 34,
    y: 49
}, {
    x: 35,
    y: 49
}, {
    x: 11,
    y: 50
}, {
    x: 12,
    y: 50
}, {
    x: 13,
    y: 50
}, {
    x: 14,
    y: 50
}, {
    x: 15,
    y: 50
}, {
    x: 16,
    y: 50
}, {
    x: 17,
    y: 50
}, {
    x: 18,
    y: 50
}, {
    x: 19,
    y: 50
}, {
    x: 20,
    y: 50
}, {
    x: 21,
    y: 50
}, {
    x: 22,
    y: 50
}, {
    x: 23,
    y: 50
}, {
    x: 24,
    y: 50
}, {
    x: 25,
    y: 50
}, {
    x: 26,
    y: 50
}, {
    x: 27,
    y: 50
}, {
    x: 28,
    y: 50
}, {
    x: 29,
    y: 50
}, {
    x: 30,
    y: 50
}, {
    x: 31,
    y: 50
}, {
    x: 32,
    y: 50
}, {
    x: 33,
    y: 50
}, {
    x: 34,
    y: 50
}, {
    x: 35,
    y: 50
}, {
    x: 36,
    y: 50
}, {
    x: 10,
    y: 51
}, {
    x: 11,
    y: 51
}, {
    x: 12,
    y: 51
}, {
    x: 13,
    y: 51
}, {
    x: 14,
    y: 51
}, {
    x: 15,
    y: 51
}, {
    x: 16,
    y: 51
}, {
    x: 17,
    y: 51
}, {
    x: 30,
    y: 51
}, {
    x: 31,
    y: 51
}, {
    x: 32,
    y: 51
}, {
    x: 33,
    y: 51
}, {
    x: 34,
    y: 51
}, {
    x: 35,
    y: 51
}, {
    x: 36,
    y: 51
}, {
    x: 37,
    y: 51
}, {
    x: 38,
    y: 51
}, {
    x: 10,
    y: 52
}, {
    x: 11,
    y: 52
}, {
    x: 12,
    y: 52
}, {
    x: 13,
    y: 52
}, {
    x: 14,
    y: 52
}, {
    x: 15,
    y: 52
}, {
    x: 16,
    y: 52
}, {
    x: 17,
    y: 52
}, {
    x: 30,
    y: 52
}, {
    x: 31,
    y: 52
}, {
    x: 32,
    y: 52
}, {
    x: 33,
    y: 52
}, {
    x: 34,
    y: 52
}, {
    x: 35,
    y: 52
}, {
    x: 36,
    y: 52
}, {
    x: 37,
    y: 52
}, {
    x: 38,
    y: 52
}, {
    x: 10,
    y: 53
}, {
    x: 11,
    y: 53
}, {
    x: 12,
    y: 53
}, {
    x: 13,
    y: 53
}, {
    x: 14,
    y: 53
}, {
    x: 15,
    y: 53
}, {
    x: 16,
    y: 53
}, {
    x: 17,
    y: 53
}, {
    x: 30,
    y: 53
}, {
    x: 31,
    y: 53
}, {
    x: 32,
    y: 53
}, {
    x: 33,
    y: 53
}, {
    x: 34,
    y: 53
}, {
    x: 35,
    y: 53
}, {
    x: 36,
    y: 53
}, {
    x: 37,
    y: 53
}, {
    x: 38,
    y: 53
}, {
    x: 10,
    y: 54
}, {
    x: 11,
    y: 54
}, {
    x: 12,
    y: 54
}, {
    x: 13,
    y: 54
}, {
    x: 14,
    y: 54
}, {
    x: 15,
    y: 54
}, {
    x: 16,
    y: 54
}, {
    x: 17,
    y: 54
}, {
    x: 30,
    y: 54
}, {
    x: 31,
    y: 54
}, {
    x: 32,
    y: 54
}, {
    x: 33,
    y: 54
}, {
    x: 34,
    y: 54
}, {
    x: 35,
    y: 54
}, {
    x: 36,
    y: 54
}, {
    x: 37,
    y: 54
}, {
    x: 38,
    y: 54
}, {
    x: 10,
    y: 55
}, {
    x: 11,
    y: 55
}, {
    x: 12,
    y: 55
}, {
    x: 13,
    y: 55
}, {
    x: 14,
    y: 55
}, {
    x: 15,
    y: 55
}, {
    x: 16,
    y: 55
}, {
    x: 17,
    y: 55
}, {
    x: 30,
    y: 55
}, {
    x: 31,
    y: 55
}, {
    x: 32,
    y: 55
}, {
    x: 33,
    y: 55
}, {
    x: 34,
    y: 55
}, {
    x: 35,
    y: 55
}, {
    x: 36,
    y: 55
}, {
    x: 37,
    y: 55
}, {
    x: 38,
    y: 55
}, {
    x: 10,
    y: 56
}, {
    x: 11,
    y: 56
}, {
    x: 12,
    y: 56
}, {
    x: 13,
    y: 56
}, {
    x: 14,
    y: 56
}, {
    x: 15,
    y: 56
}, {
    x: 16,
    y: 56
}, {
    x: 17,
    y: 56
}, {
    x: 30,
    y: 56
}, {
    x: 31,
    y: 56
}, {
    x: 32,
    y: 56
}, {
    x: 33,
    y: 56
}, {
    x: 34,
    y: 56
}, {
    x: 35,
    y: 56
}, {
    x: 36,
    y: 56
}, {
    x: 37,
    y: 56
}, {
    x: 38,
    y: 56
}, {
    x: 11,
    y: 57
}, {
    x: 12,
    y: 57
}, {
    x: 13,
    y: 57
}, {
    x: 14,
    y: 57
}, {
    x: 15,
    y: 57
}, {
    x: 16,
    y: 57
}, {
    x: 17,
    y: 57
}, {
    x: 30,
    y: 57
}, {
    x: 31,
    y: 57
}, {
    x: 32,
    y: 57
}, {
    x: 33,
    y: 57
}, {
    x: 34,
    y: 57
}, {
    x: 35,
    y: 57
}, {
    x: 36,
    y: 57
}, {
    x: 37,
    y: 57
}, {
    x: 12,
    y: 58
}, {
    x: 13,
    y: 58
}, {
    x: 14,
    y: 58
}, {
    x: 15,
    y: 58
}, {
    x: 16,
    y: 58
}, {
    x: 17,
    y: 58
}, {
    x: 29,
    y: 58
}, {
    x: 30,
    y: 58
}, {
    x: 31,
    y: 58
}, {
    x: 32,
    y: 58
}, {
    x: 33,
    y: 58
}, {
    x: 34,
    y: 58
}, {
    x: 35,
    y: 58
}, {
    x: 36,
    y: 58
}, {
    x: 13,
    y: 59
}, {
    x: 14,
    y: 59
}, {
    x: 15,
    y: 59
}, {
    x: 16,
    y: 59
}, {
    x: 17,
    y: 59
}, {
    x: 28,
    y: 59
}, {
    x: 29,
    y: 59
}, {
    x: 30,
    y: 59
}, {
    x: 31,
    y: 59
}, {
    x: 32,
    y: 59
}, {
    x: 33,
    y: 59
}, {
    x: 34,
    y: 59
}, {
    x: 35,
    y: 59
}, {
    x: 14,
    y: 60
}, {
    x: 15,
    y: 60
}, {
    x: 16,
    y: 60
}, {
    x: 17,
    y: 60
}, {
    x: 18,
    y: 60
}, {
    x: 27,
    y: 60
}, {
    x: 28,
    y: 60
}, {
    x: 29,
    y: 60
}, {
    x: 30,
    y: 60
}, {
    x: 31,
    y: 60
}, {
    x: 32,
    y: 60
}, {
    x: 33,
    y: 60
}, {
    x: 34,
    y: 60
}, {
    x: 15,
    y: 61
}, {
    x: 16,
    y: 61
}, {
    x: 17,
    y: 61
}, {
    x: 18,
    y: 61
}, {
    x: 19,
    y: 61
}, {
    x: 26,
    y: 61
}, {
    x: 27,
    y: 61
}, {
    x: 28,
    y: 61
}, {
    x: 29,
    y: 61
}, {
    x: 30,
    y: 61
}, {
    x: 31,
    y: 61
}, {
    x: 32,
    y: 61
}, {
    x: 33,
    y: 61
}, {
    x: 16,
    y: 62
}, {
    x: 17,
    y: 62
}, {
    x: 18,
    y: 62
}, {
    x: 19,
    y: 62
}, {
    x: 20,
    y: 62
}, {
    x: 25,
    y: 62
}, {
    x: 26,
    y: 62
}, {
    x: 27,
    y: 62
}, {
    x: 28,
    y: 62
}, {
    x: 29,
    y: 62
}, {
    x: 30,
    y: 62
}, {
    x: 31,
    y: 62
}, {
    x: 32,
    y: 62
}, {
    x: 17,
    y: 63
}, {
    x: 18,
    y: 63
}, {
    x: 19,
    y: 63
}, {
    x: 20,
    y: 63
}, {
    x: 21,
    y: 63
}, {
    x: 24,
    y: 63
}, {
    x: 25,
    y: 63
}, {
    x: 26,
    y: 63
}, {
    x: 27,
    y: 63
}, {
    x: 28,
    y: 63
}, {
    x: 29,
    y: 63
}, {
    x: 30,
    y: 63
}, {
    x: 31,
    y: 63
}, {
    x: 18,
    y: 64
}, {
    x: 19,
    y: 64
}, {
    x: 20,
    y: 64
}, {
    x: 21,
    y: 64
}, {
    x: 22,
    y: 64
}, {
    x: 23,
    y: 64
}, {
    x: 24,
    y: 64
}, {
    x: 25,
    y: 64
}, {
    x: 26,
    y: 64
}, {
    x: 27,
    y: 64
}, {
    x: 28,
    y: 64
}, {
    x: 29,
    y: 64
}, {
    x: 30,
    y: 64
}, {
    x: 19,
    y: 65
}, {
    x: 20,
    y: 65
}, {
    x: 21,
    y: 65
}, {
    x: 22,
    y: 65
}, {
    x: 23,
    y: 65
}, {
    x: 24,
    y: 65
}, {
    x: 25,
    y: 65
}, {
    x: 26,
    y: 65
}, {
    x: 27,
    y: 65
}, {
    x: 28,
    y: 65
}, {
    x: 29,
    y: 65
}, {
    x: 20,
    y: 66
}, {
    x: 21,
    y: 66
}, {
    x: 22,
    y: 66
}, {
    x: 23,
    y: 66
}, {
    x: 24,
    y: 66
}, {
    x: 25,
    y: 66
}, {
    x: 26,
    y: 66
}, {
    x: 27,
    y: 66
}, {
    x: 28,
    y: 66
}, {
    x: 21,
    y: 67
}, {
    x: 22,
    y: 67
}, {
    x: 23,
    y: 67
}, {
    x: 24,
    y: 67
}, {
    x: 25,
    y: 67
}, {
    x: 26,
    y: 67
}, {
    x: 27,
    y: 67
}, {
    x: 13,
    y: 46
}, {
    x: 13,
    y: 47
}, {
    x: 13,
    y: 48
}, {
    x: 13,
    y: 49
}, {
    x: 13,
    y: 50
}, {
    x: 13,
    y: 51
}, {
    x: 13,
    y: 52
}, {
    x: 13,
    y: 53
}, {
    x: 13,
    y: 54
}, {
    x: 13,
    y: 55
}, {
    x: 13,
    y: 56
}, {
    x: 13,
    y: 57
}, {
    x: 12,
    y: 47
}, {
    x: 12,
    y: 48
}, {
    x: 12,
    y: 49
}, {
    x: 12,
    y: 50
}, {
    x: 12,
    y: 51
}, {
    x: 12,
    y: 52
}, {
    x: 12,
    y: 53
}, {
    x: 12,
    y: 54
}, {
    x: 12,
    y: 55
}, {
    x: 12,
    y: 56
}, {
    x: 12,
    y: 57
}, {
    x: 11,
    y: 48
}, {
    x: 11,
    y: 49
}, {
    x: 11,
    y: 50
}, {
    x: 11,
    y: 51
}, {
    x: 11,
    y: 52
}, {
    x: 11,
    y: 53
}, {
    x: 11,
    y: 54
}, {
    x: 11,
    y: 55
}, {
    x: 11,
    y: 56
}, {
    x: 10,
    y: 49
}, {
    x: 10,
    y: 50
}, {
    x: 10,
    y: 51
}, {
    x: 10,
    y: 52
}, {
    x: 10,
    y: 53
}, {
    x: 10,
    y: 54
}, {
    x: 10,
    y: 55
}, {
    x: 9,
    y: 50
}, {
    x: 9,
    y: 51
}, {
    x: 9,
    y: 52
}, {
    x: 9,
    y: 53
}, {
    x: 9,
    y: 54
}, {
    x: 8,
    y: 51
}, {
    x: 8,
    y: 52
}, {
    x: 8,
    y: 53
}, {
    x: 34,
    y: 46
}, {
    x: 34,
    y: 47
}, {
    x: 34,
    y: 48
}, {
    x: 34,
    y: 49
}, {
    x: 34,
    y: 50
}, {
    x: 34,
    y: 51
}, {
    x: 34,
    y: 52
}, {
    x: 34,
    y: 53
}, {
    x: 34,
    y: 54
}, {
    x: 34,
    y: 55
}, {
    x: 34,
    y: 56
}, {
    x: 34,
    y: 57
}, {
    x: 35,
    y: 47
}, {
    x: 35,
    y: 48
}, {
    x: 35,
    y: 49
}, {
    x: 35,
    y: 50
}, {
    x: 35,
    y: 51
}, {
    x: 35,
    y: 52
}, {
    x: 35,
    y: 53
}, {
    x: 35,
    y: 54
}, {
    x: 35,
    y: 55
}, {
    x: 35,
    y: 56
}, {
    x: 35,
    y: 57
}, {
    x: 36,
    y: 48
}, {
    x: 36,
    y: 49
}, {
    x: 36,
    y: 50
}, {
    x: 36,
    y: 51
}, {
    x: 36,
    y: 52
}, {
    x: 36,
    y: 53
}, {
    x: 36,
    y: 54
}, {
    x: 36,
    y: 55
}, {
    x: 36,
    y: 56
}, {
    x: 37,
    y: 49
}, {
    x: 37,
    y: 50
}, {
    x: 37,
    y: 51
}, {
    x: 37,
    y: 52
}, {
    x: 37,
    y: 53
}, {
    x: 37,
    y: 54
}, {
    x: 37,
    y: 55
}, {
    x: 38,
    y: 50
}, {
    x: 38,
    y: 51
}, {
    x: 38,
    y: 52
}, {
    x: 38,
    y: 53
}, {
    x: 38,
    y: 54
}, {
    x: 39,
    y: 51
}, {
    x: 39,
    y: 52
}, {
    x: 39,
    y: 53
}];

const EASTER_EGG_BLUE_ELEMENTS = [{
    x: 18,
    y: 56
}, {
    x: 19,
    y: 56
}, {
    x: 20,
    y: 56
}, {
    x: 18,
    y: 57
}, {
    x: 21,
    y: 57
}, {
    x: 18,
    y: 58
}, {
    x: 19,
    y: 58
}, {
    x: 20,
    y: 58
}, {
    x: 21,
    y: 58
}, {
    x: 18,
    y: 59
}, {
    x: 19,
    y: 59
}, {
    x: 20,
    y: 59
}, {
    x: 18,
    y: 60
}, {
    x: 19,
    y: 60
}, {
    x: 20,
    y: 60
}, {
    x: 21,
    y: 60
}, {
    x: 19,
    y: 61
}, {
    x: 20,
    y: 61
}, {
    x: 21,
    y: 61
}, {
    x: 20,
    y: 62
}, {
    x: 21,
    y: 62
}, {
    x: 26,
    y: 56
}, {
    x: 27,
    y: 56
}, {
    x: 28,
    y: 56
}, {
    x: 25,
    y: 57
}, {
    x: 28,
    y: 57
}, {
    x: 25,
    y: 58
}, {
    x: 26,
    y: 58
}, {
    x: 27,
    y: 58
}, {
    x: 28,
    y: 58
}, {
    x: 26,
    y: 59
}, {
    x: 27,
    y: 59
}, {
    x: 28,
    y: 59
}, {
    x: 25,
    y: 60
}, {
    x: 26,
    y: 60
}, {
    x: 27,
    y: 60
}, {
    x: 28,
    y: 60
}, {
    x: 25,
    y: 61
}, {
    x: 26,
    y: 61
}, {
    x: 27,
    y: 61
}, {
    x: 25,
    y: 62
}, {
    x: 26,
    y: 62
}];

const EASTER_EGG_GREEN_ELEMENTS = [{
    x: 23,
    y: 56
}, {
    x: 24,
    y: 56
}, {
    x: 22,
    y: 57
}, {
    x: 23,
    y: 57
}, {
    x: 24,
    y: 57
}, {
    x: 23,
    y: 58
}, {
    x: 24,
    y: 58
}, {
    x: 22,
    y: 59
}, {
    x: 23,
    y: 59
}, {
    x: 24,
    y: 59
}, {
    x: 23,
    y: 63
}, {
    x: 24,
    y: 63
}];

interface Brick {
    x: number;
    y: number;
    color?: string;
    points?: number;
}

const WHITE_BRICKS: Brick[] = [];

const BRICK_COLORS = {
    white: 0.75,
    blue: 0.15,
    green: 0.1
};

     // 增加方块数量，扩大y轴范围从2到18（原来的15）
    for (let y = 2; y < 18; y++) {
        for (let x = 5; x < 60; x++) { // 保持横向范围不变
        const random = Math.random();
        let color: string | undefined;
        let points = 10;

        // 增加高级方块（绿色和蓝色）的比例，进一步提高难度
        if (random < BRICK_COLORS.green * 1.3) {
            color = "green";
            points = 20;
        } else if (random < BRICK_COLORS.green * 1.3 + BRICK_COLORS.blue * 1.3) {
            color = "blue";
            points = 15;
        }

        WHITE_BRICKS.push({
            x,
            y,
            color,
            points
        });
    }
}

const StartGameButton = (
    {
        onClick
    }: {
        onClick: () => void;
    }
) => {
    return (
        <motion.button
            onClick={onClick}
            className="bg-gradient-to-r from-blue-500 to-green-400 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg z-20"
            whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
            }}
            whileTap={{
                scale: 0.95
            }}
            initial={{
                opacity: 0,
                y: 20
            }}
            animate={{
                opacity: 1,
                y: 0
            }}
            transition={{
                duration: 0.5
            }}>点击开始游戏
                </motion.button>
    );
};

const PixelGame = () => {
    const [startGameFunction, setStartGameFunction] = useState<(() => void) | null>(null);
    const [showSystemAccess, setShowSystemAccess] = useState(false);
    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const [currentUserEmployeeId, setCurrentUserEmployeeId] = useState<string>('');

    // 修改为多球系统
    const [balls, setBalls] = useState<Ball[]>([{
        id: '1',
        x: 23,
        y: 35,
        dx: 0.77, // 提升120%的初始水平速度 (0.35 * 2.2)
        dy: -0.77, // 提升120%的初始垂直速度 (0.35 * 2.2)
        radius: 1.5
    }]);

     const [paddlePosition, setPaddlePosition] = useState(12);
    const [isDragging, setIsDragging] = useState(false);
    const [score, setScore] = useState(0);
    const [gameStarted, setGameStarted] = useState(false);
    const [destroyedPixels, setDestroyedPixels] = useState<Set<string>>(new Set());
    const [powerLevel, setPowerLevel] = useState(1);
    const [isPaused, setIsPaused] = useState(false);
    const [lastScoreChange, setLastScoreChange] = useState(0);
    const [easterEggRevealed, setEasterEggRevealed] = useState(false);
    // 长按相关状态
    const [leftButtonPressed, setLeftButtonPressed] = useState(false);
    const [rightButtonPressed, setRightButtonPressed] = useState(false);
    const [luckyWord, setLuckyWord] = useState<string | null>(null);

    const [luckyWordPosition, setLuckyWordPosition] = useState({
        x: 0,
        y: 0
    });

    const [windowSize, setWindowSize] = useState({
        width: typeof window !== "undefined" ? window.innerWidth : 0,
        height: typeof window !== "undefined" ? window.innerHeight : 0
    });

    const GAME_WIDTH = 65; // 增加横向像素块数量
    const GAME_HEIGHT = 70;
    const PADDLE_WIDTH = 10; // 相应增加挡板宽度以适应更宽的游戏区域
    const EASTER_EGG_Y_OFFSET = 40;

     useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

         window.addEventListener("resize", handleResize);
        handleResize();
        setStartGameFunction(startGame);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const [hitParticles, setHitParticles] = useState<Array<{
        id: string;
        x: number;
        y: number;
        size: number;
        color: string;
    }>>([]);

    const createHitEffect = useCallback((x: number, y: number, color: string) => {
        setHitParticles([]);
        const particles = [];

        for (let i = 0; i < 4; i++) {
            particles.push({
                id: `${Date.now()}-${i}`,
                x,
                y,
                size: 1,
                color
            });
        }

        setHitParticles(particles);

        setTimeout(() => {
            setHitParticles([]);
        }, 200);
    }, []);

      useEffect(() => {
        let animationFrameId: number;
        
        const gameLoop = () => {
            if (gameStarted && !isPaused) {
                // 更新球的位置
                updateBall();
                
                // 处理挡板移动 - 现在直接在主游戏循环中处理按钮控制
                setPaddlePosition(prev => {
                    if (leftButtonPressed && rightButtonPressed) {
                        return prev; // 如果两个按钮同时按下，不移动
                    }
                    if (leftButtonPressed) {
                        return Math.max(0, prev - 3); // 增加每次移动的距离，提升手机端操作灵敏度
                    } else if (rightButtonPressed) {
                        return Math.min(GAME_WIDTH - PADDLE_WIDTH, prev + 3); // 增加每次移动的距离，提升手机端操作灵敏度
                    }
                    return prev;
                });
            }
            animationFrameId = requestAnimationFrame(gameLoop);
        };
        
        animationFrameId = requestAnimationFrame(gameLoop);

        return () => cancelAnimationFrame(animationFrameId);
     }, [gameStarted, paddlePosition, destroyedPixels, isPaused, balls, leftButtonPressed, rightButtonPressed]);

    useEffect(() => {
        const newPowerLevel = Math.floor(score / 50) + 1;

        if (newPowerLevel !== powerLevel) {
            setPowerLevel(newPowerLevel);

    // 为所有球增加速度
    setBalls(prevBalls => prevBalls.map(ball => ({
        ...ball,
        dx: ball.dx * 1.1, // 增加每次升级的速度提升幅度
        dy: ball.dy * 1.1  // 增加每次升级的速度提升幅度
    })));
    
    // 当难度+4时增加一颗球
    if (newPowerLevel > 1 && newPowerLevel % 4 === 0) {
        addNewBall();
    }
        }

        const totalBricks = WHITE_BRICKS.length;
        const remainingBricks = totalBricks - destroyedPixels.size;

        if (remainingBricks < totalBricks * 0.3 && !easterEggRevealed) {
            setEasterEggRevealed(true);
        }
    }, [score, destroyedPixels, easterEggRevealed]);

     const startGame = () => {
        // 显示工号输入界面
        setShowSystemAccess(true);
    };
    
    // 处理工号输入确认
    const handleEmployeeIdSubmit = (employeeId: string) => {
        setCurrentUserEmployeeId(employeeId);
        setShowSystemAccess(false);
        setGameStarted(true);
        setIsPaused(false);
    };

    const togglePause = () => {
        if (gameStarted) {
            setIsPaused(!isPaused);
        }
    };

    // 添加新球的函数
    const addNewBall = () => {
        const newBallId = Date.now().toString();
        setBalls(prevBalls => [...prevBalls, {
            id: newBallId,
            x: 23,
            y: 35,
            dx: (Math.random() - 0.5) * 0.5,
            dy: -0.77,
            radius: 1.5
        }]);
    };

     const updateBall = () => {
        setBalls(prevBalls => {
            // 检查是否有任何一个球已掉落
            const anyBallLost = prevBalls.some(ball => ball.y - ball.radius >= GAME_HEIGHT);
            if (anyBallLost) {
                resetGame();
                return prevBalls;
            }

            // 更新每个球的位置
            return prevBalls.map(ball => {
                let newX = ball.x + ball.dx;
                let newY = ball.y + ball.dy;
                let newDx = ball.dx;
                let newDy = ball.dy;

                if (newX - ball.radius <= 0 || newX + ball.radius >= GAME_WIDTH - 1) {
                    newDx = -ball.dx * 1.02;
                    newX = newX - ball.radius <= 0 ? ball.radius : GAME_WIDTH - 1 - ball.radius;
                }

                if (newY - ball.radius <= 0) {
                    newDy = -ball.dy * 1.02;
                    newY = ball.radius;
                }

                if (newY + ball.radius >= GAME_HEIGHT - 1 && newX >= paddlePosition && newX <= paddlePosition + PADDLE_WIDTH - 1) {
                    newDy = -ball.dy * 1.03;
                    const hitPosition = (newX - paddlePosition) / PADDLE_WIDTH;
                    const randomFactor = (Math.random() - 0.5) * 0.4;
                    newDx = (hitPosition - 0.5) * 0.8 + randomFactor;
                    newY = GAME_HEIGHT - 1 - ball.radius;
                }

                // 方块碰撞检测
                if (newY - ball.radius <= 25) {
                    const ballX = Math.floor(newX);
                    const ballY = Math.floor(newY);

                    for (let dx = -1; dx <= 1; dx++) {
                        for (let dy = -1; dy <= 1; dy++) {
                            const checkX = ballX + dx;
                            const checkY = ballY + dy;

                            if (checkX >= 0 && checkX < GAME_WIDTH && checkY >= 0 && checkY < GAME_HEIGHT) {
                                const pixelKey = `${checkX}-${checkY}`;

                                if (!destroyedPixels.has(pixelKey) && WHITE_BRICKS.some(brick => brick.x === checkX && brick.y === checkY)) {
                                    const brick = WHITE_BRICKS.find(b => b.x === checkX && b.y === checkY);
                                    let pixelColor = "bg-white";

                                    if (brick?.color === "blue") {
                                        pixelColor = "bg-blue-500";
                                    } else if (brick?.color === "green") {
                                        pixelColor = "bg-green-400";
                                    }

                                    createHitEffect(checkX, checkY, pixelColor);
                                    setDestroyedPixels(prev => new Set(prev).add(pixelKey));
                                    const points = brick?.points || 10;
                                    setScore(prev => prev + points);
                                    setLastScoreChange(points);
                                    showLuckyWord(checkX, checkY);

                                    if (Math.abs(dy) > Math.abs(dx)) {
                                        newDy = -ball.dy;
                                    } else {
                                        newDx = -ball.dx;
                                    }

                                    const maxSpeed = 0.5 * powerLevel; // 稍微提高最大速度限制
                                    newDx = Math.min(Math.max(newDx, -maxSpeed), maxSpeed);
                                    newDy = Math.min(Math.max(newDy, -maxSpeed), maxSpeed);
                                    break;
                                }
                            }
                        }
                    }
                }

                return {
                    ...ball,
                    x: newX,
                    y: newY,
                    dx: newDx,
                    dy: newDy
                };
            });
        });
    };

     const resetGame = () => {
        setGameStarted(false);
        setIsPaused(false);
        
        // 如果有分数，显示排行榜
        if (score > 0) {
            setShowLeaderboard(true);
        }

    // 重置为单球
    setBalls([{
        id: '1',
        x: 23,
        y: 35,
        dx: 0.77, // 提升120%的初始水平速度
        dy: -0.77, // 提升120%的初始垂直速度
        radius: 1.5
    }]);

        setScore(0);
        setDestroyedPixels(new Set());
        setPowerLevel(1);
        setEasterEggRevealed(false);
        setLuckyWord(null);
    };

    const showLuckyWord = useCallback((x: number, y: number) => {
        const luckyWords = [
            "恭喜发财",
            "吉祥如意",
            "财源滚滚",
            "福星高照",
            "万事如意",
            "心想事成",
            "招财进宝",
            "富贵吉祥",
            "年年有余",
            "大吉大利",
            "喜气洋洋",
            "金玉满堂",
            "身体健康",
            "步步高升",
            "好运连连",
            "笑口常开"
        ];

        const randomWord = luckyWords[Math.floor(Math.random() * luckyWords.length)];
        setLuckyWord(randomWord);

        setLuckyWordPosition({
            x,
            y
        });

        setTimeout(() => {
            setLuckyWord(null);
        }, 2000);
    }, []);

    const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();
        setIsDragging(true);
        updatePaddlePosition(e);

        if (!gameStarted) {
            startGame();
        }
    };

    const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();

        if (isDragging && gameStarted && !isPaused) {
            updatePaddlePosition(e);
        }
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };

    const updatePaddlePosition = (e: React.MouseEvent | React.TouchEvent) => {
        let clientX = 0;

        if ("touches" in e) {
            clientX = e.touches[0].clientX;
        } else {
            clientX = e.clientX;
        }

        const relativeX = clientX;
        const pixelWidth = windowSize.width / GAME_WIDTH;
        let newPosition = Math.floor(relativeX / pixelWidth) - PADDLE_WIDTH / 2;
        newPosition = Math.max(0, Math.min(GAME_WIDTH - PADDLE_WIDTH, newPosition));
        setPaddlePosition(newPosition);
    };

    const renderPixel = (x: number, y: number) => {
        const pixelKey = `${x}-${y}`;

        if (y === GAME_HEIGHT - 1) {
            if (x >= paddlePosition && x <= paddlePosition + PADDLE_WIDTH - 1) {
                return (
                    <motion.div
                        key={pixelKey}
                        className="w-full h-full bg-white"
                        whileHover={{
                            scale: 1.05
                        }}
                        animate={{
                            scale: isDragging ? [1, 1.02, 1] : 1
                        }}
                        transition={{
                            duration: 0.2
                        }} />
                );
            }

            return <div key={pixelKey} className="w-full h-full" />;
        }

        // 检查是否是任何一个球的像素
        for (const ball of balls) {
            const ballX = Math.floor(ball.x);
            const ballY = Math.floor(ball.y);
            const ballPattern = [[0, 1, 0], [2, 1, 2], [0, 2, 0]];
            const relX = x - ballX + 1;
            const relY = y - ballY + 1;

            if (relX >= 0 && relX < 3 && relY >= 0 && relY < 3) {
                const patternValue = ballPattern[relY][relX];

                if (patternValue === 1) {
                    return (
                        <motion.div
                            key={pixelKey}
                            className="w-full h-full bg-blue-500 shadow-[0_0_3px_rgba(59,130,246,0.9)]"
                            animate={{
                                scale: [1, 1.05, 1]
                            }}
                            transition={{
                                duration: 0.3,
                                repeat: Infinity
                            }} />
                    );
                } else if (patternValue === 2) {
                    return (
                        <motion.div
                            key={pixelKey}
                            className="w-full h-full bg-green-400 shadow-[0_0_3px_rgba(74,222,128,0.9)]"
                            animate={{
                                scale: [1, 1.05, 1]
                            }}
                            transition={{
                                duration: 0.3,
                                repeat: Infinity,
                                delay: 0.1
                            }} />
                    );
                }
            }
        }

        const brick = WHITE_BRICKS.find(b => b.x === x && b.y === y);

        if (!destroyedPixels.has(pixelKey) && brick) {
            let bgColor = "bg-white";
            let glowClass = "";

            let animateProps: any = {
                opacity: 1,
                scale: 1
            };

            if (brick.color === "blue") {
                bgColor = "bg-blue-500";
                glowClass = "shadow-[0_0_3px_rgba(59,130,246,0.9)]";

                animateProps = {
                    opacity: [1, 0.6, 1],
                    scale: [1, 1.03, 1],

                    boxShadow: [
                        "0 0 3px rgba(59,130,246,0.9)",
                        "0 0 6px rgba(59,130,246,0.6)",
                        "0 0 3px rgba(59,130,246,0.9)"
                    ]
                };
            } else if (brick.color === "green") {
                bgColor = "bg-green-400";
                glowClass = "shadow-[0_0_3px_rgba(74,222,128,0.9)]";

                animateProps = {
                    opacity: [1, 0.7, 1],
                    scale: [1, 1.02, 1],

                    boxShadow: [
                        "0 0 3px rgba(74,222,128,0.9)",
                        "0 0 8px rgba(74,222,128,0.7)",
                        "0 0 3px rgba(74,222,128,0.9)"
                    ]
                };
            } else {
                animateProps = {
                    opacity: [1, 0.9, 1],
                    scale: [1, 1.01, 1]
                };
            }

            return (
                <motion.div
                    key={pixelKey}
                    className={`w-full h-full ${bgColor} ${glowClass}`}
                    initial={{
                        opacity: 0,
                        scale: 0.9
                    }}
                    animate={animateProps}
                    exit={{
                        opacity: 0
                    }}
                    transition={{
                        initial: {
                            delay: (x + y) * 0.005
                        },

                        animate: {
                            duration: brick.color === "blue" ? 2 : brick.color === "green" ? 2.5 : 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                    whileHover={{
                        scale: 1.05
                    }} />
            );
        }

        if (easterEggRevealed) {
            const isEasterEggBlue = EASTER_EGG_BLUE_ELEMENTS.some(el => el.x === x && el.y === y);

            if (isEasterEggBlue) {
                return (
                    <motion.div
                        key={pixelKey}
                        className="w-full h-full bg-blue-500 shadow-[0_0_3px_rgba(59,130,246,0.9)]"
                        initial={{
                            opacity: 0,
                            scale: 0.5
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 100
                        }}
                        whileHover={{
                            scale: 1.05
                        }} />
                );
            }

            const isEasterEggGreen = EASTER_EGG_GREEN_ELEMENTS.some(el => el.x === x && el.y === y);

            if (isEasterEggGreen) {
                return (
                    <motion.div
                        key={pixelKey}
                        className="w-full h-full bg-green-400 shadow-[0_0_3px_rgba(74,222,128,0.9)]"
                        initial={{
                            opacity: 0,
                            scale: 0.5
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 100,
                            delay: 0.05
                        }}
                        whileHover={{
                            scale: 1.05
                        }} />
                );
            }

            const isEasterEggWhite = EASTER_EGG_PIXELS.some(pixel => pixel.x === x && pixel.y === y);

            if (isEasterEggWhite) {
                return (
                    <motion.div
                        key={pixelKey}
                        className="w-full h-full bg-white"
                        initial={{
                            opacity: 0,
                            scale: 0.5
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 100,
                            delay: 0.1
                        }}
                        whileHover={{
                            scale: 1.05
                        }} />
                );
            }
        }

        return <div key={pixelKey} className="w-full h-full" />;
    };

    const renderHitParticles = () => {
        return hitParticles.map(particle => <motion.div
            key={particle.id}
            className={`absolute ${particle.color}`}
            style={{
                left: `${particle.x * (100 / GAME_WIDTH)}%`,
                top: `${particle.y * (100 / GAME_HEIGHT)}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                transform: "translate(-50%, -50%)"
            }}
            initial={{
                opacity: 0,
                scale: 0
            }}
            animate={{
                opacity: 1,
                scale: [1, 1.5, 0],
                x: [0, Math.random() * 10 - 5],
                y: [0, Math.random() * 10 - 5]
            }}
            exit={{
                opacity: 0,
                scale: 0
            }}
            transition={{
                duration: 0.2
            }} />);
    };

    const renderLuckyWord = () => {
        if (!luckyWord)
            return null;

        return (
            <motion.div
                className="absolute text-white font-bold text-sm md:text-base z-10 pointer-events-none"
                style={{
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)"
                }}
                initial={{
                    opacity: 0,
                    y: 0,
                    scale: 0.8
                }}
                animate={{
                    y: [-20, -40],
                    opacity: [0, 1, 0],
                    scale: [0.8, 1.2, 1]
                }}
                transition={{
                    duration: 2,
                    ease: "easeInOut"
                }}>
                {luckyWord}
            </motion.div>
        );
    };

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.startPixelGame = startGameFunction;
        }

        return () => {
            if (typeof window !== "undefined") {
                delete window.startPixelGame;
            }
        };
    }, [startGameFunction]);

    // 渲染工号输入和排行榜组件
    if (showSystemAccess) {
        return <SystemAccess onSubmit={handleEmployeeIdSubmit} />;
    }

    if (showLeaderboard) {
        return (
            <Leaderboard 
                currentScore={score} 
                onClose={() => {
                    setShowLeaderboard(false);
                    if (!gameStarted) {
                        // 如果游戏已经结束，重置游戏
                        resetGame();
                    }
                }} 
                currentUserEmployeeId={currentUserEmployeeId}
            />
        );
    }

    return (
        <div className="relative w-full h-full flex flex-col items-center">
            {}
            <div className="flex justify-between items-center w-full max-w-md mb-0.5 px-2">
                <motion.div
                    className="text-white text-[1rem] font-bold flex items-center"
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}>分数: 
                              <AnimatePresence mode="wait">
                        <motion.span
                            key={score}
                            className="ml-1"
                            initial={{
                                opacity: 0,
                                y: -10
                            }}
                            animate={{
                                opacity: 1,
                                y: 0
                            }}
                            exit={{
                                opacity: 0,
                                y: 10
                            }}
                            transition={{
                                duration: 0.2
                            }}>
                            {score}
                        </motion.span>
                    </AnimatePresence>
                    {}
                    {lastScoreChange > 0 && <motion.div
                        className="absolute -top-10 text-green-400 font-bold text-sm"
                        initial={{
                            opacity: 0,
                            y: 0
                        }}
                        animate={{
                            y: -20,
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 0.6
                        }}
                        onAnimationComplete={() => setLastScoreChange(0)}>+{lastScoreChange}
                        {lastScoreChange > 10 && <span className="ml-1 text-green-400">!</span>}
                    </motion.div>}
                </motion.div>
                <motion.div
                    className="flex space-x-2"
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}>
                    {}
                    <div className="text-white text-[0.8rem]">难度: {powerLevel}
                    </div>
                     {}
                     {gameStarted && (
                       <div className="flex items-center space-x-2">
                         <motion.button
                            onClick={togglePause}
                            className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-500 transition-colors"
                            whileHover={{
                                scale: 1.05
                            }}
                            whileTap={{
                                scale: 0.95
                            }}>
                            {isPaused ? "继续" : "暂停"}
                        </motion.button>
                        
                        {/* 查看排行榜按钮 */}
                        <motion.button
                            onClick={() => setShowLeaderboard(true)}
                            className="px-2 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-500 transition-colors"
                            whileHover={{
                                scale: 1.05
                            }}
                            whileTap={{
                                scale: 0.95
                            }}>
                            排行榜
                        </motion.button>
                       </div>
                    )}
                </motion.div>
            </div>
            {}
            <motion.div
                id="pixel-game"
                className="grid gap-[0.5px] w-[98%] h-auto max-w-full mx-auto relative overflow-hidden"
                style={{
                    gridTemplateColumns: `repeat(${GAME_WIDTH}, 1fr)`,
                    aspectRatio: GAME_WIDTH / GAME_HEIGHT
                }}
                onMouseDown={handleDragStart}
                onMouseMove={handleDragMove}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchMove={handleDragMove}
                onTouchEnd={handleDragEnd}
                initial={{
                    opacity: 0,
                    y: 20
                }}
                animate={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: 0.5
                }}>
                {}
                {Array.from({
                    length: GAME_HEIGHT
                }).map((_, y) => Array.from({
                    length: GAME_WIDTH
                }).map((_, x) => renderPixel(x, y)))}
                {}
                <AnimatePresence>
                    {renderHitParticles()}
                </AnimatePresence>
                {}
                <AnimatePresence>
                    {renderLuckyWord()}
                </AnimatePresence>
                {}
                {isPaused && <motion.div
                    className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center"
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}
                    exit={{
                        opacity: 0
                    }}>
                    <div className="text-white text-[1.1rem] font-bold text-center">游戏暂停
                                     <div className="text-sm opacity-70 mt-[8px]">点击继续游戏</div>
                    </div>
                </motion.div>}
                {}
                {!gameStarted && !isPaused && <motion.div
                    className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: 1
                    }}
                    exit={{
                        opacity: 0
                    }}>
                    <StartGameButton onClick={startGame} />
                </motion.div>}
            </motion.div>
            {}
            <motion.div
                className="text-white text-sm mt-2 opacity-70 px-3 py-1 rounded-full bg-black bg-opacity-50 border border-gray-700"
                initial={{
                    opacity: 0,
                    y: 10
                }}
                animate={{
                    opacity: 0.7,
                    y: 0
                }}
                transition={{
                    delay: 1,
                    type: "spring"
                }}
                whileHover={{
                    opacity: 1,
                    scale: 1.05
                }}>
                {gameStarted ? "在整个屏幕上左右滑动控制挡板" : "点击开始按钮开始游戏"}
            </motion.div>
            {}
              {/* 横向按钮布局，优化手机端操作体验 */}
              <div className="flex justify-center items-center space-x-4 mt-3 mb-1 w-full max-w-md">
                <motion.button
                    // 鼠标事件处理
                    onMouseDown={() => setLeftButtonPressed(true)}
                    onMouseUp={() => setLeftButtonPressed(false)}
                    onMouseLeave={() => setLeftButtonPressed(false)}
                     // 触摸事件处理 - 优化版本
                     onTouchStart={(e) => {
                         e.preventDefault(); // 阻止默认行为，避免页面滚动
                         setLeftButtonPressed(true);
                         if (!gameStarted) {
                             startGame(); // 触摸按钮时如果游戏未开始，则启动游戏
                         }
                     }}
                     onTouchEnd={() => setLeftButtonPressed(false)}
                     onTouchCancel={() => setLeftButtonPressed(false)}
                     // 防止在移动设备上的默认行为
                     onContextMenu={(e) => e.preventDefault()}
                     className="game-button bg-blue-600 text-white py-4 px-8 rounded-full text-lg font-bold shadow-lg w-[45%] min-w-[120px] active:scale-95 transition-all duration-150"
                    whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(59, 130, 246, 0.9)"
                    }}
                    whileTap={{
                        scale: 0.95
                    }}
                    // 增强按钮的视觉反馈，更适合手机端操作
                    animate={{
                        scale: leftButtonPressed ? 0.92 : 1, // 增加按下时的缩放效果
                        opacity: 1,
                        x: leftButtonPressed ? -2 : 0, // 增加按下时的微小位移，提供更好的触觉反馈
                        boxShadow: leftButtonPressed ? "0 0 30px rgba(59, 130, 246, 1.2)" : "0 0 20px rgba(59, 130, 246, 0.9)"
                    }}
                    transition={{
                        delay: 0.8,
                        type: "spring",
                        stiffness: 400, // 增加刚度，使响应更迅速
                        damping: 15 // 减小阻尼，使动画更灵敏
                    }}
                    disabled={isPaused}
                    // 确保按钮在触摸设备上有更好的响应
                    style={{ touchAction: 'manipulation' }}>
                    <i className="fa-solid fa-arrow-left"></i>
                </motion.button>
                 <motion.button
                    // 鼠标事件处理
                    onMouseDown={() => setRightButtonPressed(true)}
                    onMouseUp={() => setRightButtonPressed(false)}
                    onMouseLeave={() => setRightButtonPressed(false)}
                     // 触摸事件处理 - 优化版本
                     onTouchStart={(e) => {
                         e.preventDefault(); // 阻止默认行为，避免页面滚动
                         setRightButtonPressed(true);
                         if (!gameStarted) {
                             startGame(); // 触摸按钮时如果游戏未开始，则启动游戏
                         }
                     }}
                     onTouchEnd={() => setRightButtonPressed(false)}
                     onTouchCancel={() => setRightButtonPressed(false)}
                     // 防止在移动设备上的默认行为
                     onContextMenu={(e) => e.preventDefault()}
                     className="game-button bg-green-500 text-white py-4 px-8 rounded-full text-lg font-bold shadow-lg w-[45%] min-w-[120px] active:scale-95 transition-all duration-150"
                    whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(74, 222, 128, 0.9)"
                    }}
                    whileTap={{
                        scale: 0.95
                    }}
                    // 增强按钮的视觉反馈，更适合手机端操作
                    animate={{
                        scale: rightButtonPressed ? 0.92 : 1, // 增加按下时的缩放效果
                        opacity: 1,
                        x: rightButtonPressed ? 2 : 0, // 增加按下时的微小位移，提供更好的触觉反馈
                        boxShadow: rightButtonPressed ? "0 0 30px rgba(74, 222, 128, 1.2)" : "0 0 20px rgba(74, 222, 128, 0.9)"
                    }}
                    transition={{
                        delay: 0.8,
                        type: "spring",
                        stiffness: 400, // 增加刚度，使响应更迅速
                        damping: 15 // 减小阻尼，使动画更灵敏
                    }}
                    disabled={isPaused}
                    // 确保按钮在触摸设备上有更好的响应
                    style={{ touchAction: 'manipulation' }}>
                    <i className="fa-solid fa-arrow-right"></i>
                </motion.button>
            </div>
            {}
            {gameStarted && <motion.div
                className="text-white text-xs mt-1.5 opacity-60"
                initial={{
                    opacity: 0
                }}
                animate={{
                    opacity: 0.6
                }}
                transition={{
                    delay: 1.5
                }}>剩余砖块: {WHITE_BRICKS.length - destroyedPixels.size}/ {WHITE_BRICKS.length}
            </motion.div>}
        </div>
     );
};

export default function Home() {
    const [showAnimation, setShowAnimation] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowAnimation(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const floatAnimation = {
        y: [0, -8, 0],

        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    return (
        <div
            className="h-screen w-full flex flex-col items-center justify-between py-4 px-4 text-white font-mono bg-black overflow-hidden cursor-crosshair user-select-none">
            {}
            <div
                className="w-full h-full flex flex-col items-center justify-between relative">
                {}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: -20
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.8
                    }}
                    className="text-center z-10 mt-2 w-full max-w-xs">
                    <motion.img
                        src="https://lf-code-agent.coze.cn/obj/x-ai-cn/320725250818/attachment/组 36785@1x_20260126102311.png"
                        alt="2026 码上安全 设计部"
                        className="w-full mx-auto"
                        initial={{
                            scale: 0.9
                        }}
                        animate={{
                            scale: 1
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 100
                        }} />
                </motion.div>
                {}
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.9
                    }}
                    animate={{
                        opacity: showAnimation ? 0 : 1,
                        scale: showAnimation ? 0.9 : 1
                    }}
                    transition={{
                        duration: 0.8,
                        delay: 0.5
                    }}
                    className="w-full flex justify-center">
                    {}
                    <div
                        className="box-border max-w-[calc(100vw)] max-h-[70vh] mx-auto my-5 p-2.5 overflow-hidden bg-black game-container"
                        style={{
                            boxSizing: "border-box"
                        }}>
                        <PixelGame />
                    </div>
                </motion.div>
                {}
                {}
                <motion.div
                    className={`text-center flex justify-center items-center z-20 mb-2 w-full max-w-xs ${showAnimation ? "absolute" : "relative"}`}
                    initial={{
                        opacity: 0,
                        y: 0,
                        scale: 1.5
                    }}
                    animate={showAnimation ? {
                        opacity: 1,
                        y: [0, 280],
                        scale: [1.5, 1],
                        rotate: [0, -5, 0, 5, 0]
                    } : {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    }}
                    transition={{
                        duration: 1,
                        ease: "easeInOut"
                    }}>
                    <motion.img
                        src="https://lf-code-agent.coze.cn/obj/x-ai-cn/320725250818/attachment/容器@1x_20260126102811.png"
                        alt="2026设计部新春晚宴"
                        className="w-full"
                        whileHover={{
                            scale: 1.05
                        }} />
                </motion.div>
                {}
                {showAnimation && <div className="absolute inset-0 bg-black flex items-center justify-center">
                    <motion.div
                        className="text-white text-xl font-bold"
                        initial={{
                            opacity: 0
                        }}
                        animate={{
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 2,
                            ease: "easeInOut"
                        }}>2026 设计部
                                    </motion.div>
                </div>}
            </div>
        </div>
    );
}